import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { glob } from "glob";
import { Liquid } from "liquidjs";
import { marked } from "marked";
import { parse as parseYaml } from "yaml";

const projectDirectory = process.cwd();
await import('./prepare-dpp-atlas.mjs');
const sourceDirectory = path.join(projectDirectory, "docs");
const outputDirectory = path.join(projectDirectory, "_site");

const splitFrontMatter = (source) => {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: source };
  return { data: parseYaml(match[1]) ?? {}, content: match[2] };
};

const normalizeJekyllIncludes = (source) =>
  source.replace(
    /{%\s*include\s+([A-Za-z0-9_./-]+)([^%]*)%}/g,
    (_match, file, rawParameters) => {
      const parameters = [];
      const parameterPattern = /([A-Za-z_][A-Za-z0-9_-]*)=(?:"([^"]*)"|'([^']*)'|([^\s]+))/g;
      for (const match of rawParameters.matchAll(parameterPattern)) {
        const [, name, doubleQuoted, singleQuoted, expression] = match;
        const value =
          doubleQuoted !== undefined
            ? JSON.stringify(doubleQuoted)
            : singleQuoted !== undefined
              ? JSON.stringify(singleQuoted)
              : expression;
        parameters.push(`${name}: ${value}`);
      }
      const argumentsList = ["page: page", "site: site", ...parameters].join(", ");
      return `{% render "${file}", ${argumentsList} %}`;
    }
  );

const config = parseYaml(await readFile(path.join(sourceDirectory, "_config.yml"), "utf8"));
const publications = parseYaml(
  await readFile(path.join(sourceDirectory, "_data", "publications.yml"), "utf8")
);
const homepageFaq = parseYaml(
  await readFile(path.join(sourceDirectory, "_data", "homepage_faq.yml"), "utf8")
);
const authors = parseYaml(
  await readFile(path.join(sourceDirectory, "_data", "authors.yml"), "utf8")
);

const site = {
  ...config,
  data: { publications, homepage_faq: homepageFaq, authors,
    case_studies: parseYaml(await readFile(path.join(sourceDirectory, "_data", "case_studies.yml"), "utf8")),
    dpp_candidate: JSON.parse(await readFile(path.join(sourceDirectory, "_data", "dpp_candidate.json"), "utf8")),
    dpp_calendar: JSON.parse(await readFile(path.join(sourceDirectory, "_data", "dpp_calendar.json"), "utf8"))
  },
  time: new Date(),
  url: config.url,
  baseurl: config.baseurl
};

const liquid = new Liquid({
  root: [
    path.join(sourceDirectory, "_includes"),
    path.join(sourceDirectory, "_layouts"),
    sourceDirectory
  ],
  extname: ".html",
  strictFilters: false,
  strictVariables: false
});

const withBaseUrl = (value = "") => {
  if (/^[a-z]+:\/\//i.test(String(value))) return String(value);
  const clean = String(value).startsWith("/") ? String(value) : `/${value}`;
  return `${site.baseurl || ""}${clean}`.replace(/\/{2,}/g, "/");
};

liquid.registerFilter("relative_url", withBaseUrl);
liquid.registerFilter("absolute_url", (value = "") => `${site.url}${withBaseUrl(value)}`);
liquid.registerFilter("jsonify", (value) => JSON.stringify(value));
liquid.registerFilter("date_to_xmlschema", (value) => new Date(value).toISOString());
liquid.registerFilter("date", (value, format) => {
  const date = new Date(value);
  if (format === "%Y-%m-%d") return date.toISOString().slice(0, 10);
  return date.toISOString();
});

marked.use({
  gfm: true,
  breaks: false
});

const renderLayout = async (layoutName, page, content) => {
  const layoutSource = await readFile(
    path.join(sourceDirectory, "_layouts", `${layoutName}.html`),
    "utf8"
  );
  const layout = splitFrontMatter(layoutSource);
  const rendered = await liquid.parseAndRender(normalizeJekyllIncludes(layout.content), {
    page,
    site,
    content
  });

  if (layout.data.layout) {
    return renderLayout(layout.data.layout, page, rendered);
  }
  return rendered;
};

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await cp(path.join(sourceDirectory, "assets"), path.join(outputDirectory, "assets"), {
  recursive: true
});

await cp(path.join(sourceDirectory, 'dpp-explorer'), path.join(outputDirectory, 'dpp-explorer'), { recursive: true });
await cp(path.join(sourceDirectory, 'downloads'), path.join(outputDirectory, 'downloads'), { recursive: true });

const passthroughFiles = await glob("*.{html,pdf,txt,csv,ico}", {
  cwd: sourceDirectory,
  nodir: true,
  windowsPathsNoEscape: true
});

for (const file of passthroughFiles) {
  await cp(path.join(sourceDirectory, file), path.join(outputDirectory, file));
}

const markdownFiles = await glob("*.md", {
  cwd: sourceDirectory,
  nodir: true,
  windowsPathsNoEscape: true
});

site.pages = [];
for (const file of markdownFiles) {
  const source = await readFile(path.join(sourceDirectory, file), "utf8");
  const { data } = splitFrontMatter(source);
  const permalink = data.permalink || `/${file.replace(/\.md$/i, ".html")}`;
  site.pages.push({ ...data, url: permalink });
}

for (const file of markdownFiles) {
  const source = await readFile(path.join(sourceDirectory, file), "utf8");
  const { data, content } = splitFrontMatter(source);
  const permalink = data.permalink || `/${file.replace(/\.md$/i, ".html")}`;
  const page = { ...data, url: permalink };
  const liquidContent = await liquid.parseAndRender(normalizeJekyllIncludes(content), { page, site });
  const htmlContent =
    data.schema_type === "CollectionPage" ? liquidContent : marked.parse(liquidContent);
  const output = data.layout
    ? await renderLayout(data.layout, page, htmlContent)
    : htmlContent;

  const outputRelativePath =
    permalink === "/"
      ? "index.html"
      : permalink.replace(/^\/+/, "").replace(/\/$/, "/index.html");
  const outputPath = path.join(outputDirectory, ...outputRelativePath.split("/"));
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, output, "utf8");
}

for (const file of ["robots.txt", "sitemap.xml", "llms.txt"]) {
  const source = await readFile(path.join(sourceDirectory, file), "utf8");
  const { content } = splitFrontMatter(source);
  const output = await liquid.parseAndRender(content, { site, page: { url: `/${file}` } });
  await writeFile(path.join(outputDirectory, file), output, "utf8");
}

// Mirror Jekyll's `include: [".well-known"]` behavior in the dependency-light
// local/Sites preview so security.txt is tested exactly where it is deployed.
const wellKnownDirectory = path.join(sourceDirectory, ".well-known");
await cp(wellKnownDirectory, path.join(outputDirectory, ".well-known"), {
  recursive: true
});

console.log(`Built local preview with ${markdownFiles.length} rendered Markdown pages.`);
