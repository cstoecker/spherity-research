// One description of each published image, shared by the figure preparation
// script and the publication test, so embedded metadata follows the page.
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {parse} from 'yaml';

export const cyberDefencePagePath = 'cyber-defence-multi-domain-pressure-amplified-by-ai.md';
export const cyberDefenceAssetUrl = '/assets/cyber-defence-multi-domain-pressure/';
export const cyberDefenceDoi = 'https://doi.org/10.5281/zenodo.25067851';

export async function loadCyberDefencePage(sourceDirectory = 'docs') {
  const source = await readFile(path.join(sourceDirectory, cyberDefencePagePath), 'utf8');
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter) throw new Error('The cyber defence publication page requires YAML front matter.');
  return parse(frontmatter[1]);
}

const shared = page => ({
  licensePage: `${page.canonical_url}#license-and-citation`,
  metadataDate: String(page.last_modified_at).slice(0, 10)
});

export function createFigureMetadata(page, figure, format) {
  return {
    ...shared(page), format,
    title: figure.name, description: figure.caption, creator: figure.creator_name,
    keywords: figure.keywords, rights: figure.copyright_notice, credit: figure.credit_text,
    source: `${page.canonical_url}#${figure.id}-figure`, license: figure.license
  };
}

export function createCoverMetadata(page) {
  const media = page.associated_media[0];
  return {
    ...shared(page), format: 'image/jpeg',
    title: `${media.name} — first-page cover`, description: media.cover_image_alt,
    creator: 'Carsten Stöcker', keywords: page.keywords,
    rights: `${page.copyright_notice}. Licensed under CC BY 4.0.`, credit: page.image_credit_text,
    source: new URL(media.url.slice(1), new URL('.', page.canonical_url)).href, license: page.license
  };
}
