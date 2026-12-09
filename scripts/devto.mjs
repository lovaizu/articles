// Sends each English article that it gets to dev.to through the Forem API.
// Usage: node scripts/devto.mjs draft|publish <en/slug.md>...
//
// draft makes a draft on dev.to of each article that has no `id` in its
// front matter yet, and writes the id that dev.to gives it there, so that
// each later run updates the same article. It updates the draft of an
// article with an id while its front matter says `published: false`, and
// leaves the article alone once it says `published: true`, as the article
// may be published already, and only the merge publishes it.
// publish updates the article of each id with the file as it stands, with
// `published` of its front matter, so that the merge of the pull request
// publishes the article.
//
// dev.to takes no image by the API, so each relative image path becomes the
// URL of the file on GitHub at the commit, and a new commit gives a new URL
// past the cache of dev.to.
// It reads DEVTO_API_KEY, GITHUB_REPOSITORY, and GITHUB_SHA.
import { readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const [mode, ...files] = process.argv.slice(2);
if (!["draft", "publish"].includes(mode) || files.length === 0) {
  console.error("Usage: node scripts/devto.mjs draft|publish <en/slug.md>...");
  process.exit(2);
}
const { DEVTO_API_KEY: key, GITHUB_REPOSITORY: repo, GITHUB_SHA: sha } = process.env;
if (!key || !repo || !sha) {
  console.error("devto.mjs: DEVTO_API_KEY, GITHUB_REPOSITORY, and GITHUB_SHA must be set.");
  process.exit(2);
}

const frontMatter = /^---\n([\s\S]*?)\n---\n/;
const idLine = /^id: *(\d+) *\n/m;

async function api(method, path, article) {
  const response = await fetch(`https://dev.to/api${path}`, {
    method,
    headers: { "api-key": key, accept: "application/vnd.forem.api-v1+json", "content-type": "application/json" },
    body: JSON.stringify({ article }),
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
    } else if (/^published: *true *$/m.test(keys)) {
      console.log(`${file}: it says published: true, so the merge publishes ${id}, and its draft stays as it is.`);
    } else {
      await api("PUT", `/articles/${id}`, { body_markdown: draft });
      console.log(`${file}: dev.to updated the draft ${id}.`);
    }
  } else {
    if (!id) throw new Error(`devto.mjs: ${file} has no id, so the pull request of the article didn't make its draft.`);
    const sent = await api("PUT", `/articles/${id}`, { body_markdown: body(text, file) });
    console.log(`${file}: dev.to updated ${id}, published: ${sent.published}, ${sent.url}`);
  }
}
