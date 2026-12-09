// Writes the PNG file of each SVG file that it gets, where the article of its
// language reads it, and prints the path of each PNG file that it writes.
// figures/<slug>/<name>.ja.svg makes images/<slug>/<name>.ja.png, as Zenn
// reads images/ alone, and figures/<slug>/<name>.en.svg makes
// en/images/<slug>/<name>.en.png, next to the English article.
// Usage: node scripts/png.mjs <file.svg>...
//
// resvg draws each figure with Noto Sans JP alone, and never with a font of
// the machine, so each machine makes the same PNG file from an SVG file.
// The fonts come from a fixed commit of notofonts/noto-cjk, and each file
// must match its SHA-256, so a changed file never draws a figure. They stay
// in a cache outside the repository, so that each worktree of each machine
// uses the files of one download.
import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, dirname, join } from "node:path";
import { Resvg } from "@resvg/resvg-js";

const commit = "523d033d6cb47f4a80c58a35753646f5c3608a78"; // tag Sans2.004
const fonts = {
  "NotoSansJP-Regular.otf": "dff723ba59d57d136764a04b9b2d03205544f7cd785a711442d6d2d085ac5073",
  "NotoSansJP-Bold.otf": "1b0edfb500b73a4fa8a4fcaae1bbbd403994e08e73e3e0da37e70d3853f42c5f",
};
// Twice the size of the SVG file, so that a figure stays sharp on a screen
// with a high pixel density.
const zoom = 2;

const sha256 = (data) => createHash("sha256").update(data).digest("hex");

async function font(dir, name, hash) {
  const path = join(dir, name);
  const cached = await readFile(path).catch(() => null);
  if (cached && sha256(cached) === hash) return path;
  const url = `https://raw.githubusercontent.com/notofonts/noto-cjk/${commit}/Sans/SubsetOTF/JP/${name}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`png.mjs: the download of ${url} failed with HTTP ${response.status}.`);
  const data = Buffer.from(await response.arrayBuffer());
  if (sha256(data) !== hash) throw new Error(`png.mjs: ${url} doesn't match its SHA-256, so png.mjs drew no figure.`);
  // A file that a stopped download left half written never takes the name.
  await writeFile(`${path}.part`, data);
  await rename(`${path}.part`, path);
  return path;
}

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("Usage: node scripts/png.mjs <file.svg>...");
  process.exit(2);
}
const dir = join(process.env.XDG_CACHE_HOME || join(homedir(), ".cache"), "lovaizu-articles", "fonts");
await mkdir(dir, { recursive: true });
const fontFiles = await Promise.all(Object.entries(fonts).map(([name, hash]) => font(dir, name, hash)));
for (const svg of files) {
  const resvg = new Resvg(await readFile(svg), {
    fitTo: { mode: "zoom", value: zoom },
    font: { fontFiles, loadSystemFonts: false, defaultFontFamily: "Noto Sans JP" },
  });
  const name = basename(svg).replace(/\.svg$/, ".png");
  const slug = basename(dirname(svg));
  const png = name.endsWith(".en.png") ? join("en", "images", slug, name) : join("images", slug, name);
  await mkdir(dirname(png), { recursive: true });
  await writeFile(png, resvg.render().asPng());
  console.log(png);
}
