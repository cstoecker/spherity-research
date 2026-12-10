// Publish web derivatives of the "Cyber Defence Under Sustained Multi-Domain
// Pressure" figures from the unchanged vector PDFs of the Zenodo source package.
//
// Names, descriptions and rights come from the page front matter, so the page,
// its structured data and the embedded file metadata cannot drift apart.
// Requires poppler-utils (pdftocairo, pdftoppm). Usage:
//   node scripts/prepare-cyber-defence-figures.mjs
import {execFile} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdtemp, readFile, rm, stat, writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import sharp from 'sharp';
import {cyberDefenceAssetUrl, cyberDefenceDoi, createCoverMetadata, createFigureMetadata, loadCyberDefencePage} from './lib/cyber-defence-image-metadata.mjs';
import {embedImageXmp, embedSvgMetadata} from './lib/image-metadata.mjs';

const run = promisify(execFile);
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docs = path.join(repo, 'docs');
const assetUrl = cyberDefenceAssetUrl;
const pngLongSide = 2400;
// Figure 7 prints a note on the lower edge of its page box. LaTeX does not clip
// it in the paper; a taller web canvas keeps the descenders visible here.
const extraBottomPoints = {'figure-07-timing-counterfactual-overlapping-deadlines': 5};

const xml = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const sha256 = buffer => createHash('sha256').update(buffer).digest('hex');
const local = url => path.join(docs, url.replace(/^\//, ''));

const page = await loadCyberDefencePage(docs);
const temporary = await mkdtemp(path.join(os.tmpdir(), 'cyber-defence-figures-'));

async function describe(url, format, encodingFormat) {
  const buffer = await readFile(local(url));
  return {format, encoding_format: encodingFormat, url, bytes: buffer.length, sha256: sha256(buffer)};
}

const figures = [];
try {
  for (const figure of page.figure_objects) {
    if (!/^figure-\d{2}-[a-z0-9-]+$/.test(figure.id)) throw new Error(`Unexpected figure id: ${figure.id}`);
    const pdfUrl = `${assetUrl}${figure.id}.pdf`;
    const pdf = await readFile(local(pdfUrl));
    const rawFile = path.join(temporary, `${figure.id}.svg`);
    // Lettering becomes outlines, so the SVG renders without any font or file dependency.
    await run('pdftocairo', ['-svg', local(pdfUrl), rawFile]);
    const raw = await readFile(rawFile, 'utf8');
    const header = raw.match(/<svg\b[^>]*\bwidth="([\d.]+)(?:pt)?" height="([\d.]+)(?:pt)?" viewBox="0 0 ([\d.]+) ([\d.]+)"[^>]*>/);
    if (!header) throw new Error(`${figure.id}: unexpected SVG header.`);
    if (/<(?:title|desc|metadata)\b/.test(raw)) throw new Error(`${figure.id}: unexpected descriptive nodes in source.`);
    const boxWidth = Number(header[3]);
    const boxHeight = Number(header[4]) + (extraBottomPoints[figure.id] || 0);
    if (Math.abs(figure.width / figure.height - boxWidth / boxHeight) > 0.002) {
      throw new Error(`${figure.id}: front matter size ${figure.width}×${figure.height} does not match ${boxWidth}×${boxHeight} pt.`);
    }
    const opening = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${figure.width}" height="${figure.height}" viewBox="0 0 ${boxWidth} ${boxHeight}" role="img" aria-labelledby="${figure.id}-title ${figure.id}-desc">` +
      `<title id="${figure.id}-title">${xml(figure.name)}</title><desc id="${figure.id}-desc">${xml(figure.alt)}</desc>` +
      `<rect width="${boxWidth}" height="${boxHeight}" fill="#ffffff"/>`;
    const svg = embedSvgMetadata(raw.replace(header[0], opening), createFigureMetadata(page, figure, 'image/svg+xml'), 'publication-metadata');
    await writeFile(local(figure.content_url), svg);

    const landscape = figure.width >= figure.height;
    const rendered = await sharp(Buffer.from(svg), {density: 288})
      .resize(landscape ? {width: pngLongSide} : {height: pngLongSide})
      .flatten({background: '#ffffff'})
      .png({compressionLevel: 9})
      .toBuffer({resolveWithObject: true});
    await writeFile(local(figure.raster_url), embedImageXmp(rendered.data, createFigureMetadata(page, figure, 'image/png')));

    figures.push({
      id: figure.id,
      figure_number: Number(figure.id.slice(7, 9)),
      name: figure.name,
      alt: figure.alt,
      caption: figure.caption,
      width: figure.width,
      height: figure.height,
      png_width: rendered.info.width,
      png_height: rendered.info.height,
      creator: figure.creator_name,
      copyright_notice: figure.copyright_notice,
      license: figure.license,
      keywords: figure.keywords,
      source_pdf_sha256: sha256(pdf),
      artwork: 'Original vector PDF from the Zenodo source package; lettering converted to outlines for self-contained SVG delivery.' +
        (extraBottomPoints[figure.id] ? ` Canvas extended by ${extraBottomPoints[figure.id]} pt at the lower edge so the note is not clipped.` : ''),
      content_url: figure.content_url,
      downloads: [
        await describe(figure.content_url, 'SVG', 'image/svg+xml'),
        await describe(figure.raster_url, 'PNG', 'image/png'),
        await describe(pdfUrl, 'PDF', 'application/pdf')
      ]
    });
  }

  // First-page cover of the hosted PDF, used by the page, the social card and PDF sharing.
  const media = page.associated_media[0];
  const coverBase = path.join(temporary, 'cover');
  await run('pdftoppm', ['-f', '1', '-l', '1', '-scale-to', '1600', '-jpeg', '-jpegopt', 'quality=92', '-singlefile', local(media.url), coverBase]);
  const cover = embedImageXmp(await readFile(`${coverBase}.jpg`), createCoverMetadata(page));
  await writeFile(local(media.cover_image), cover);
  const coverSize = await sharp(cover).metadata();

  const manifest = {
    version: page.paper_version,
    date: String(page.last_modified_at).slice(0, 10),
    title: page.citation_title,
    canonical_url: page.canonical_url,
    doi: cyberDefenceDoi,
    author: 'Carsten Stöcker',
    copyright_notice: page.copyright_notice,
    license: page.license,
    preprint: {
      ...(await describe(media.url, 'PDF', 'application/pdf')),
      note: 'Byte-identical to the file deposited on Zenodo.'
    },
    cover: {
      ...(await describe(media.cover_image, 'JPEG', 'image/jpeg')),
      width: coverSize.width, height: coverSize.height
    },
    figures
  };
  const manifestFile = local(`${assetUrl}assets-manifest.json`);
  await writeFile(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Prepared ${figures.length} figures, the cover and ${path.relative(repo, manifestFile)} (${(await stat(manifestFile)).size} bytes).`);
} finally {
  await rm(temporary, {recursive: true, force: true});
}
