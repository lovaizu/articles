// The cases of the push to main, in which `publish` chooses the articles that
// dev.to gets. A stub plays dev.to, as a real call would publish.
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import assert from "node:assert/strict";

const script = join(import.meta.dirname, "devto.mjs");
const repo = "owner/articles";

// Plays dev.to: it lists the ids of STUB_UNPUBLISHED as unpublished, or
// gives STUB_LIST as the list where it's set, answers each PUT as published
// as its body says, and writes each request to STUB_LOG.
const stub = `
import { appendFileSync } from "node:fs";
globalThis.fetch = async (url, init) => {
  const request = { method: init.method, url: String(url), headers: init.headers, article: init.body === undefined ? undefined : JSON.parse(init.body).article };
  appendFileSync(process.env.STUB_LOG, JSON.stringify(request) + "\\n");
  const reply = init.method === "GET"
    ? process.env.STUB_LIST ?? JSON.stringify(JSON.parse(process.env.STUB_UNPUBLISHED).map((id) => ({ id })))
    : JSON.stringify({ published: /^published: true$/m.test(request.article.body_markdown), url: "https://dev.to/owner/x" });
  return new Response(reply, { status: 200 });
};
`;

let dir;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "devto-test-"));
  mkdirSync(join(dir, "work"));
  writeFileSync(join(dir, "stub.mjs"), stub);
  writeFileSync(join(dir, "gitconfig"), "");
  git("init", "--quiet", "--initial-branch=main");
  git("config", "gc.auto", "0");
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

function git(...args) {
  const run = spawnSync("git", args, { cwd: join(dir, "work"), encoding: "utf8", env: gitEnv() });
  if (run.status !== 0) throw new Error(`git ${args.join(" ")}: ${run.stderr}`);
  return run.stdout.trim();
}

function gitEnv() {
  return {
    PATH: process.env.PATH,
    HOME: dir,
    GIT_CONFIG_GLOBAL: join(dir, "gitconfig"),
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_AUTHOR_NAME: "test",
    GIT_AUTHOR_EMAIL: "test@example.com",
    GIT_COMMITTER_NAME: "test",
    GIT_COMMITTER_EMAIL: "test@example.com",
  };
}

function write(path, text) {
  const full = join(dir, "work", path);
  mkdirSync(join(full, ".."), { recursive: true });
  writeFileSync(full, text);
}

function commit() {
  git("add", "--all");
  git("commit", "--quiet", "--allow-empty", "--message", "change");
  return git("rev-parse", "HEAD");
}

function article(id, published, text = "Text.") {
  return `---\nid: ${id}\ntitle: "Article ${id}"\npublished: ${published}\n---\n\n${text}\n`;
}

// Runs `publish` from the commit before the push to HEAD, and gives what it
// sent dev.to.
function publish(before, files, { unpublished = [], list } = {}) {
  const sha = git("rev-parse", "HEAD");
  const log = join(dir, "requests.log");
  writeFileSync(log, "");
  const env = { ...gitEnv(), DEVTO_API_KEY: "key", GITHUB_REPOSITORY: repo, GITHUB_SHA: sha, STUB_LOG: log, STUB_UNPUBLISHED: JSON.stringify(unpublished) };
  if (list !== undefined) env.STUB_LIST = list;
  const run = spawnSync(process.execPath, ["--import", join(dir, "stub.mjs"), script, "publish", before, ...files], { cwd: join(dir, "work"), encoding: "utf8", env });
  const requests = readFileSync(log, "utf8").split("\n").filter(Boolean).map((line) => JSON.parse(line));
  return { status: run.status, stderr: run.stderr, sha, requests };
}

const listRequest = {
  method: "GET",
  url: "https://dev.to/api/articles/me/unpublished?per_page=1000",
  headers: { "api-key": "key", accept: "application/vnd.forem.api-v1+json", "content-type": "application/json" },
};

function putRequest(id, article) {
  return { method: "PUT", url: `https://dev.to/api/articles/${id}`, headers: listRequest.headers, article: { body_markdown: article } };
}

test("publish sends an article whose text the push changed, with its figures at the pushed commit", () => {
  write("en/a.md", article(1, true));
  write("en/b.md", article(2, true));
  const before = commit();
  write("en/a.md", article(1, true, "![Flow](images/a/flow.en.png)"));
  commit();

  const { status, sha, requests } = publish(before, ["en/a.md", "en/b.md"]);

  assert.equal(status, 0);
  assert.deepEqual(requests, [
    listRequest,
    putRequest(1, `---\ntitle: "Article 1"\npublished: true\n---\n\n![Flow](https://raw.githubusercontent.com/${repo}/${sha}/en/images/a/flow.en.png)\n`),
  ]);
});

test("publish sends an article whose figure the push changed", () => {
  write("en/a.md", article(1, true));
  write("en/images/a/flow.en.png", "old");
  write("en/b.md", article(2, true));
  const before = commit();
  write("en/images/a/flow.en.png", "new");
  commit();

  const { status, requests } = publish(before, ["en/a.md", "en/b.md"]);

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest, putRequest(1, `---\ntitle: "Article 1"\npublished: true\n---\n\nText.\n`)]);
});

test("publish leaves out an article whose slug only begins another article's figures folder", () => {
  write("en/a.md", article(1, true));
  write("en/images/ab/flow.en.png", "old");
  const before = commit();
  write("en/images/ab/flow.en.png", "new");
  commit();

  const { status, requests } = publish(before, ["en/a.md"]);

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest]);
});

test("publish sends nothing for a push that changed no article and leaves none waiting", () => {
  write("en/a.md", article(1, true));
  write("en/b.md", article(2, false));
  const before = commit();
  write("scripts/devto.mjs", "changed");
  commit();

  const { status, requests } = publish(before, ["en/a.md", "en/b.md"], { unpublished: [2] });

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest]);
});

test("publish sends an unchanged article that says published: true while dev.to lists it as unpublished", () => {
  write("en/a.md", article(1, true));
  write("en/b.md", article(2, true));
  const before = commit();
  write("scripts/devto.mjs", "changed");
  commit();

  const { status, requests } = publish(before, ["en/a.md", "en/b.md"], { unpublished: [2, 3] });

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest, putRequest(2, `---\ntitle: "Article 2"\npublished: true\n---\n\nText.\n`)]);
});

test("publish sends once an article that the push changed while dev.to lists it as unpublished", () => {
  write("en/a.md", article(1, false));
  const before = commit();
  write("en/a.md", article(1, true));
  commit();

  const { status, requests } = publish(before, ["en/a.md"], { unpublished: [1] });

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest, putRequest(1, `---\ntitle: "Article 1"\npublished: true\n---\n\nText.\n`)]);
});

test("publish leaves out an article that the push deleted along with its figures", () => {
  write("en/a.md", article(1, true));
  write("en/images/a/flow.en.png", "figure");
  write("en/b.md", article(2, true));
  const before = commit();
  git("rm", "--quiet", "-r", "en/a.md", "en/images/a");
  commit();

  const { status, requests } = publish(before, ["en/b.md"], { unpublished: [1] });

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest]);
});

test("publish refuses an article that the push changed but that has no id", () => {
  write("en/a.md", "---\ntitle: \"A\"\npublished: true\n---\n\nText.\n");
  const before = commit();
  write("en/a.md", "---\ntitle: \"A\"\npublished: true\n---\n\nNew text.\n");
  commit();

  const { status, stderr, requests } = publish(before, ["en/a.md"]);

  assert.equal(status, 1);
  assert.match(stderr, /devto\.mjs: en\/a\.md has no id, so the pull request of the article didn't make its draft\./);
  assert.deepEqual(requests, [listRequest]);
});

test("publish leaves out an article that the push didn't change and that has no id", () => {
  write("en/a.md", "---\ntitle: \"A\"\npublished: true\n---\n\nText.\n");
  const before = commit();
  write("scripts/devto.mjs", "changed");
  commit();

  const { status, requests } = publish(before, ["en/a.md"], { unpublished: [1] });

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest]);
});

test("publish refuses a commit before the push that the repository doesn't hold", () => {
  write("en/a.md", article(1, true));
  commit();

  const { status, stderr, requests } = publish("0000000000000000000000000000000000000000", ["en/a.md"]);

  assert.equal(status, 2);
  assert.equal(
    stderr,
    "devto.mjs: publish takes the commit before the push, and 0000000000000000000000000000000000000000 is no commit of this repository.\n" +
      "Usage: node scripts/devto.mjs draft <en/slug.md>...\n" +
      "       node scripts/devto.mjs publish <commit before the push> <en/slug.md>...\n",
  );
  assert.deepEqual(requests, []);
});

test("publish refuses a list of unpublished articles that holds an article with no id", () => {
  write("en/a.md", article(1, true));
  const before = commit();
  write("en/a.md", article(1, true, "New text."));
  commit();

  const { status, stderr, requests } = publish(before, ["en/a.md"], { list: '[{"title":"A"}]' });

  assert.equal(status, 1);
  assert.match(stderr, /devto\.mjs: dev\.to listed the unpublished articles as no array of articles with an id: \[\{"title":"A"\}\]/);
  assert.deepEqual(requests, [listRequest]);
});
