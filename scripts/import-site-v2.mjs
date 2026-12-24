// Import the supplied, trusted static design as bilingual server-rendered content.
// Usage: node scripts/import-site-v2.mjs /path/to/aiia_site_v2.html
import { readFileSync, writeFileSync } from "node:fs";

const source = readFileSync(process.argv[2], "utf8");
const decode = (text) => text.replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const pages = [...source.matchAll(/<div class="page(?: active)?" id="page-(\w+)">([\s\S]*?)(?=\n<!-- ============|\n<\/main>)/g)];
const content = {};
for (const lang of ["zh", "en"]) {
  content[lang] = {};
  for (const [, name, markup] of pages) {
    let html = markup.trim().replace(/<\/div>\s*$/, "");
    html = html.replace(/<([\w]+)([^>]*\bdata-zh="[^"]*"[^>]*)>([\s\S]*?)<\/\1>/g, (all, tag, attrs) => {
      const text = attrs.match(new RegExp(`data-${lang}="([^"]*)"`));
      return `<${tag}${attrs.replace(/\s+data-(?:zh|en)="[^"]*"/g, "")}>${decode(text[1])}</${tag}>`;
    });
    html = html.replace(/<button([^>]*?)onclick="go\('(\w+)'\)"([^>]*)>([\s\S]*?)<\/button>/g,
      (_, before, target, after, label) => `<a${before}href="/${lang}${target === "home" ? "" : `/${target}`}"${after}>${label}</a>`);
    if (/<script|\son\w+=|javascript:/i.test(html)) throw new Error(`Unexpected executable markup in ${name}`);
    content[lang][name] = html;
  }
}
writeFileSync("src/content/site-v2.json", JSON.stringify(content, null, 2) + "\n");
let css = source.match(/<style>([\s\S]*?)<\/style>/)[1];
const colors = {
  "#25334E": "#0D254B", "#1B2436": "#071529", "#2E3E5C": "#163463",
  "#FDA0B0": "#C8A56F", "#FAC8D1": "#DCC193", "#26354F": "#0D254B",
  "#202C42": "#0A1D3B", "#31425F": "#163463", "#28374F": "#0D254B",
  "253,160,176": "200,165,111",
};
for (const [from, to] of Object.entries(colors)) css = css.replaceAll(from, to);
css = css.replace(/:root\s*\{/g, "& {").replace(/\bbody\s*\{/g, "& {");
css = css.replace(/font-family:Arial,[^;]+;/, 'font-family:var(--font-sans);');
css = css.replaceAll('.nav button', '.nav a').replaceAll('.lang button', '.lang a');
// CSS nesting keeps the reference layout isolated from existing shared styles.
writeFileSync("src/app/site-v2.css", `.v2-site {\n${css}\n}\n`);
