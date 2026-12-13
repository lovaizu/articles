// Sends English articles to dev.to through the Forem API.
// Usage: node scripts/devto.mjs draft <en/slug.md>...
//        node scripts/devto.mjs publish <commit before the push> <en/slug.md>...
//
// draft makes a draft on dev.to of each article that has no `id` in its
// front matter yet, and writes the id that dev.to gives it there, so that
// each later run updates the same article. It updates the draft of an
// article with an id while its front matter says `published: false`, and
// leaves the article alone once it says `published: true`, as the article
// may be published already, and only the merge publishes it.
// publish updates the article of each id with the file as it stands, with
// `published` of its front matter, so that the merge of the pull request
// publishes the article. It sends only each article that the push changed,
// text or figures, and each article that says `published: true` while dev.to
// holds it unpublished, as dev.to refused with HTTP 429 the second of two
// articles sent within a second, and a publish that dev.to refused then goes
// out with the next push.
//
// dev.to takes no image by the API, so each relative image path becomes the
// URL of the file on GitHub at the commit, and a new commit gives a new URL
// past the cache of dev.to.
// It reads DEVTO_API_KEY, GITHUB_REPOSITORY, and GITHUB_SHA.
import { spawnSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";

const usage = `Usage: node scripts/devto.mjs draft <en/slug.md>...
       node scripts/devto.mjs publish <commit before the push> <en/slug.md>...`;
const [mode, ...args] = process.argv.slice(2);
const before = mode === "publish" ? args.shift() : undefined;
const files = args;
if (!["draft", "publish"].includes(mode) || files.length === 0) {
  console.error(usage);
  process.exit(2);
}
const { DEVTO_API_KEY: key, GITHUB_REPOSITORY: repo, GITHUB_SHA: sha } = process.env;
if (!key || !repo || !sha) {
  console.error("devto.mjs: DEVTO_API_KEY, GITHUB_REPOSITORY, and GITHUB_SHA must be set.");
  process.exit(2);
}

const frontMatter = /^---\n([\s\S]*?)\n---\n/;
const idLine = /^id: *(\d+) *\n/m;
const publishedTrue = /^published: *true *$/m;

function git(...gitArgs) {
  const run = spawnSync("git", gitArgs, { encoding: "utf8" });
  if (run.error) throw run.error;
  return run;
}

if (mode === "publish" && git("rev-parse", "--verify", "--quiet", `${before}^{commit}`).status !== 0) {
  console.error(`devto.mjs: publish takes the commit before the push, and ${before} is no commit of this repository.\n${usage}`);
  process.exit(2);
}

async function api(method, path, article) {
  const response = await fetch(`https://dev.to/api${path}`, {
    method,
    headers: { "api-key": key, accept: "application/vnd.forem.api-v1+json", "content-type": "application/json" },
    body: article === undefined ? undefined : JSON.stringify({ article }),
  });
  if (!response.ok) throw new Error(`devto.mjs: ${method} ${path} failed with HTTP ${response.status}: ${await response.text()}`);
  return response.json();
}

// The body that dev.to gets: the file without its id, which isn't a key of
// dev.to, and with each relative image path made a URL on GitHub.
function body(text, file) {
  const base = `https://raw.githubusercontent.com/${repo}/${sha}/${dirname(file)}`;
  return text
    .replace(frontMatter, (all, keys) => `---\n${keys.replace(idLine, "")}\n---\n`)
    .replace(/(!\[[^\]]*\]\()(?!https?:|\/)([^)\s]+)\)/g, (all, start, path) => `${start}${base}/${path})`);
}

// The figures of an article are part of it, as its body names their URLs at
// the commit.
function pushChanged(file) {
  const figures = join(dirname(file), "images", basename(file, ".md"));
  const diff = git("diff", "--quiet", before, sha, "--", file, figures);
  if (diff.status !== 0 && diff.status !== 1) throw new Error(`devto.mjs: git diff failed: ${diff.stderr}`);
  return diff.status === 1;
}

async function unpublishedIds() {
  const listed = await api("GET", "/articles/me/unpublished?per_page=1000");
  if (!Array.isArray(listed) || !listed.every((article) => Number.isInteger(article?.id))) {
    throw new Error(`devto.mjs: dev.to listed the unpublished articles as no array of articles with an id: ${JSON.stringify(listed)}`);
  }
  return new Set(listed.map((article) => String(article.id)));
}

const waitingIds = mode === "publish" ? await unpublishedIds() : undefined;

for (const file of files) {
  const text = await readFile(file, "utf8");
  const keys = text.match(frontMatter)?.[1];
  if (keys === undefined) throw new Error(`devto.mjs: ${file} has no front matter.`);
  const id = keys.match(idLine)?.[1];
  if (mode === "draft") {
    const unpublished = text.replace(frontMatter, (all, k) => `---\n${k.replace(/^published:.*$/m, "published: false")}\n---\n`);
    const draft = body(unpublished, file);
    if (!id) {
      const made = await api("POST", "/articles", { body_markdown: draft });
      await writeFile(file, text.replace(frontMatter, (all, k) => `---\nid: ${made.id}\n${k}\n---\n`));
      console.log(`${file}: dev.to made the draft ${made.id}.`);
    } else if (publishedTrue.test(keys)) {
      console.log(`${file}: it says published: true, so the merge publishes ${id}, and its draft stays as it is.`);
    } else {
      await api("PUT", `/articles/${id}`, { body_markdown: draft });
      console.log(`${file}: dev.to updated the draft ${id}.`);
    }
  } else {
    const waiting = id !== undefined && publishedTrue.test(keys) && waitingIds.has(id);
    if (!pushChanged(file) && !waiting) continue;
    if (!id) throw new Error(`devto.mjs: ${file} has no id, so the pull request of the article didn't make its draft.`);
    const sent = await api("PUT", `/articles/${id}`, { body_markdown: body(text, file) });
    console.log(`${file}: dev.to updated ${id}, published: ${sent.published}, ${sent.url}`);
  }
}
