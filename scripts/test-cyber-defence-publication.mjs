import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import sharp from 'sharp';
import {createImageXmp} from './lib/image-metadata.mjs';
import {
  createCoverMetadata, createFigureMetadata, cyberDefenceAssetUrl, cyberDefenceDoi, cyberDefencePagePath, loadCyberDefencePage
} from './lib/cyber-defence-image-metadata.mjs';

const page = await loadCyberDefencePage();
const source = fs.readFileSync(`docs/${cyberDefencePagePath}`, 'utf8');
const file = pathname => `docs${pathname}`;
const digest = (algorithm, pathname) => crypto.createHash(algorithm).update(fs.readFileSync(file(pathname))).digest('hex');
const manifest = JSON.parse(fs.readFileSync(file(`${cyberDefenceAssetUrl}assets-manifest.json`), 'utf8'));

test('hosted preprint is byte-identical to the Zenodo deposit', () => {
  // SHA-256 of the deposited file; the MD5 is the checksum Zenodo publishes for record 25067851.
  assert.equal(digest('sha256', page.pdf_url), 'ed9052f061f45b2f1affd8118483fcf025eb1f9100fe0c8dd122fa27ea7d4e64');
  assert.equal(digest('md5', page.pdf_url), '7c84d69a6fd5681d8b046a4598287b90');
  assert.equal(manifest.preprint.sha256, digest('sha256', page.pdf_url));
  assert.equal(manifest.doi, cyberDefenceDoi);
});

test('page presents the work as a preprint with its DOI, hypothesis status and declarations', () => {
  assert.match(page.paper_status, /preprint/i);
  assert.match(page.paper_status, /Not peer reviewed/);
  assert.equal(page.citations[0], cyberDefenceDoi);
  assert.ok(source.includes(`(${cyberDefenceDoi})`));
  assert.match(page.answer_summary, /hypothesis/);
  for (const heading of ['Author and competing interests', 'Use of generative AI', 'Checks made for this page']) {
    assert.ok(source.includes(`**${heading}.**`), heading);
  }
});

test('six main figures ship as SVG, PNG and original PDF with matching embedded metadata', async () => {
  assert.deepEqual(page.figure_objects.map(figure => Number(figure.id.slice(7, 9))), [1, 2, 3, 5, 6, 7]);
  assert.equal(manifest.figures.length, page.figure_objects.length);
  for (const [index, figure] of page.figure_objects.entries()) {
    const record = manifest.figures[index];
    assert.equal(record.id, figure.id);
    assert.deepEqual(figure.distributions.map(item => item.label), ['SVG', 'PNG', 'PDF']);
    for (const download of record.downloads) {
      assert.equal(fs.statSync(file(download.url)).size, download.bytes, download.url);
      assert.equal(digest('sha256', download.url), download.sha256, download.url);
    }
    assert.equal(record.source_pdf_sha256, digest('sha256', `${cyberDefenceAssetUrl}${figure.id}.pdf`));
    assert.match(figure.caption, /OpenAI ChatGPT assisted with figure code and layout\./, figure.id);
    assert.match(figure.caption, new RegExp(`Source: preprint v1\\.0, Figure ${record.figure_number}\\.$`), figure.id);
    assert.ok(source.includes(`where: "id", "${figure.id}"`), `${figure.id} is not placed on the page`);

    const svg = fs.readFileSync(file(figure.content_url), 'utf8');
    assert.ok(svg.includes(`<metadata id="publication-metadata">${createImageXmp(createFigureMetadata(page, figure, 'image/svg+xml'))}</metadata>`), figure.id);
    assert.match(svg, new RegExp(`^<\\?xml[^>]*\\?>\\s*<svg [^>]*width="${figure.width}" height="${figure.height}"[^>]*role="img"`), figure.id);
    assert.ok(svg.includes(`<title id="${figure.id}-title">`) && svg.includes(`<desc id="${figure.id}-desc">`), figure.id);
    assert.doesNotMatch(svg, /<text\b|<image\b|<script\b|<foreignObject\b/, figure.id);

    const png = await sharp(file(figure.raster_url)).metadata();
    assert.equal(png.xmp?.toString(), createImageXmp(createFigureMetadata(page, figure, 'image/png')), figure.id);
    assert.equal(Math.max(png.width, png.height), 2400, figure.id);
    assert.ok(Math.abs(png.width / png.height - figure.width / figure.height) < 0.003, figure.id);
  }
});

test('cover is the first page of the hosted PDF with rights metadata', async () => {
  const cover = await sharp(file(page.cover_image)).metadata();
  assert.equal(cover.xmp?.toString(), createImageXmp(createCoverMetadata(page)));
  assert.equal(page.associated_media[0].cover_image, page.cover_image);
  assert.equal(manifest.cover.sha256, digest('sha256', page.cover_image));
  assert.ok(cover.height > cover.width);
  // The cover is shown on the page, linked to the PDF, at its intrinsic size.
  const shown = source.match(/<a href="\{\{ page\.pdf_url \| relative_url \}\}"><img src="\{\{ page\.cover_image \| relative_url \}\}" alt="\{\{ page\.cover_image_alt \}\}" width="(\d+)" height="(\d+)"/);
  assert.ok(shown, 'paper cover figure is missing from the page');
  assert.deepEqual([Number(shown[1]), Number(shown[2])], [cover.width, cover.height]);
});
