// The cases of the push to main, in which `publish` chooses the articles that
// dev.to gets, and the cases of the pace and the retries of each write to
// dev.to. A stub plays dev.to, as a real call would publish, and the clock, so
// that no test waits as long as the script asks.
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import assert from "node:assert/strict";

const script = join(import.meta.dirname, "devto.mjs");
const repo = "owner/articles";

// Plays dev.to: it lists the ids of STUB_UNPUBLISHED as unpublished, or
// gives STUB_LIST as the list where it's set, answers each write with the next
// answer of STUB_WRITE_ANSWERS while one is left, else as published as its
// body says, and writes each request to STUB_LOG. It plays the clock too: it
// holds the time at stubNow, and writes each wait that the script asks for to
// STUB_LOG, and ends the wait at once.
const stubNow = "2026-12-18T00:00:00Z";
const stub = `
import { appendFileSync } from "node:fs";
const log = (entry) => appendFileSync(process.env.STUB_LOG, JSON.stringify(entry) + "\\n");
const writeAnswers = JSON.parse(process.env.STUB_WRITE_ANSWERS ?? "[]");
const now = Date.parse("${stubNow}");
Date.now = () => now;
const endAtOnce = globalThis.setTimeout;
globalThis.setTimeout = (callback, waitMs) => {
  log({ waitMs });
  return endAtOnce(callback, 0);
};
globalThis.fetch = async (url, init) => {
  const request = { method: init.method, url: String(url), headers: init.headers, article: init.body === undefined ? undefined : JSON.parse(init.body).article };
  log(request);
  if (init.method === "GET") {
    return new Response(process.env.STUB_LIST ?? JSON.stringify(JSON.parse(process.env.STUB_UNPUBLISHED).map((id) => ({ id }))), { status: 200 });
  }
  const answer = writeAnswers.shift();
  if (answer !== undefined) return new Response("Rate limit reached", answer);
  return new Response(JSON.stringify({ id: 10, published: /^published: true$/m.test(request.article.body_markdown), url: "https://dev.to/owner/x" }), { status: 200 });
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
// sent dev.to and each wait it asked for.
function publish(before, files, options) {
  return run(["publish", before, ...files], options);
}

// Runs `draft` at HEAD, and gives what it sent dev.to and each wait it asked
// for.
function draft(files, options) {
  return run(["draft", ...files], options);
}

function run(args, { unpublished = [], list, writeAnswers = [] } = {}) {
  const sha = git("rev-parse", "HEAD");
  const log = join(dir, "requests.log");
  writeFileSync(log, "");
  const env = {
    ...gitEnv(),
    DEVTO_API_KEY: "key",
    GITHUB_REPOSITORY: repo,
    GITHUB_SHA: sha,
    STUB_LOG: log,
    STUB_UNPUBLISHED: JSON.stringify(unpublished),
    STUB_WRITE_ANSWERS: JSON.stringify(writeAnswers),
    // A zone other than GMT, so that a test fails where the script reads an
    // HTTP date in local time.
    TZ: "Asia/Tokyo",
  };
  if (list !== undefined) env.STUB_LIST = list;
  const child = spawnSync(process.execPath, ["--import", join(dir, "stub.mjs"), script, ...args], { cwd: join(dir, "work"), encoding: "utf8", env });
  const requests = readFileSync(log, "utf8").split("\n").filter(Boolean).map((line) => JSON.parse(line));
  return { status: child.status, stderr: child.stderr, sha, requests };
}

const listRequest = {
  method: "GET",
  url: "https://dev.to/api/articles/me/unpublished?per_page=1000",
  headers: { "api-key": "key", accept: "application/vnd.forem.api-v1+json", "content-type": "application/json" },
};

function putRequest(id, article) {
  return { method: "PUT", url: `https://dev.to/api/articles/${id}`, headers: listRequest.headers, article: { body_markdown: article } };
}

function postRequest(article) {
  return { method: "POST", url: "https://dev.to/api/articles", headers: listRequest.headers, article: { body_markdown: article } };
}

const tooManyRequests = { status: 429 };

function tooManyRequestsRetryAfter(retryAfter) {
  return { status: 429, headers: { "retry-after": retryAfter } };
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

test("publish waits 2 seconds between one write to dev.to and the next", () => {
  write("en/a.md", article(1, true));
  write("en/b.md", article(2, true));
  write("en/c.md", article(3, true));
  const before = commit();
  write("en/a.md", article(1, true, "New text."));
  write("en/b.md", article(2, true, "New text."));
  write("en/c.md", article(3, true, "New text."));
  commit();

  const { status, requests } = publish(before, ["en/a.md", "en/b.md", "en/c.md"]);

  assert.equal(status, 0);
  assert.deepEqual(requests, [
    listRequest,
    putRequest(1, `---\ntitle: "Article 1"\npublished: true\n---\n\nNew text.\n`),
    { waitMs: 2000 },
    putRequest(2, `---\ntitle: "Article 2"\npublished: true\n---\n\nNew text.\n`),
    { waitMs: 2000 },
    putRequest(3, `---\ntitle: "Article 3"\npublished: true\n---\n\nNew text.\n`),
  ]);
});

test("draft waits 2 seconds between making one draft on dev.to and updating the next", () => {
  write("en/a.md", `---\ntitle: "A"\npublished: false\n---\n\nText.\n`);
  write("en/b.md", article(2, false));
  commit();

  const { status, requests } = draft(["en/a.md", "en/b.md"]);

  assert.equal(status, 0);
  assert.deepEqual(requests, [
    postRequest(`---\ntitle: "A"\npublished: false\n---\n\nText.\n`),
    { waitMs: 2000 },
    putRequest(2, `---\ntitle: "Article 2"\npublished: false\n---\n\nText.\n`),
  ]);
});

test("publish retries a write that dev.to refused with HTTP 429 once the seconds of its Retry-After pass", () => {
  write("en/a.md", article(1, true));
  const before = commit();
  write("en/a.md", article(1, true, "New text."));
  commit();
  const sent = putRequest(1, `---\ntitle: "Article 1"\npublished: true\n---\n\nNew text.\n`);

  const { status, requests } = publish(before, ["en/a.md"], { writeAnswers: [tooManyRequestsRetryAfter("5")] });

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest, sent, { waitMs: 5000 }, sent]);
});

test("publish retries a write that dev.to refused with HTTP 429 at the HTTP date of its Retry-After", () => {
  write("en/a.md", article(1, true));
  const before = commit();
  write("en/a.md", article(1, true, "New text."));
  commit();
  const sent = putRequest(1, `---\ntitle: "Article 1"\npublished: true\n---\n\nNew text.\n`);
  const threeSecondsAfterNow = new Date(Date.parse(stubNow) + 3000).toUTCString();

  const { status, requests } = publish(before, ["en/a.md"], { writeAnswers: [tooManyRequestsRetryAfter(threeSecondsAfterNow)] });

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest, sent, { waitMs: 3000 }, sent]);
});

test("publish retries a write that dev.to refused with HTTP 429 at once where its Retry-After is an HTTP date already past", () => {
  write("en/a.md", article(1, true));
  const before = commit();
  write("en/a.md", article(1, true, "New text."));
  commit();
  const sent = putRequest(1, `---\ntitle: "Article 1"\npublished: true\n---\n\nNew text.\n`);
  const oneSecondBeforeNow = new Date(Date.parse(stubNow) - 1000).toUTCString();

  const { status, requests } = publish(before, ["en/a.md"], { writeAnswers: [tooManyRequestsRetryAfter(oneSecondBeforeNow)] });

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest, sent, { waitMs: 0 }, sent]);
});

test("publish retries a write that dev.to refused with HTTP 429 and no Retry-After after 2, 4, then 8 seconds", () => {
  write("en/a.md", article(1, true));
  const before = commit();
  write("en/a.md", article(1, true, "New text."));
  commit();
  const sent = putRequest(1, `---\ntitle: "Article 1"\npublished: true\n---\n\nNew text.\n`);

  const { status, requests } = publish(before, ["en/a.md"], { writeAnswers: [tooManyRequests, tooManyRequests, tooManyRequests] });

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest, sent, { waitMs: 2000 }, sent, { waitMs: 4000 }, sent, { waitMs: 8000 }, sent]);
});

test("publish retries a write that dev.to refused with HTTP 429 at the obsolete HTTP dates of its Retry-After", () => {
  write("en/a.md", article(1, true));
  const before = commit();
  write("en/a.md", article(1, true, "New text."));
  commit();
  const sent = putRequest(1, `---\ntitle: "Article 1"\npublished: true\n---\n\nNew text.\n`);
  // stubNow is Friday, 18 December 2026, 00:00:00 GMT.
  const rfc850ThreeSecondsAfterNow = "Friday, 18-Dec-26 00:00:03 GMT";
  const asctimeFiveSecondsAfterNow = "Fri Dec 18 00:00:05 2026";

  const { status, requests } = publish(before, ["en/a.md"], {
    writeAnswers: [tooManyRequestsRetryAfter(rfc850ThreeSecondsAfterNow), tooManyRequestsRetryAfter(asctimeFiveSecondsAfterNow)],
  });

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest, sent, { waitMs: 3000 }, sent, { waitMs: 5000 }, sent]);
});

test("publish retries a write that dev.to refused with HTTP 429 after 2, 4, then 8 seconds where it can't read the Retry-After", () => {
  write("en/a.md", article(1, true));
  const before = commit();
  write("en/a.md", article(1, true, "New text."));
  commit();
  const sent = putRequest(1, `---\ntitle: "Article 1"\npublished: true\n---\n\nNew text.\n`);

  // Neither whole seconds nor an HTTP date, though Date.parse reads each as a date.
  const unreadable = ["1.5", "-1", "abc 12"].map(tooManyRequestsRetryAfter);
  const { status, requests } = publish(before, ["en/a.md"], { writeAnswers: unreadable });

  assert.equal(status, 0);
  assert.deepEqual(requests, [listRequest, sent, { waitMs: 2000 }, sent, { waitMs: 4000 }, sent, { waitMs: 8000 }, sent]);
});

test("publish fails with the HTTP 429 of dev.to once it refuses the third retry of a write", () => {
  write("en/a.md", article(1, true));
  write("en/b.md", article(2, true));
  const before = commit();
  write("en/a.md", article(1, true, "New text."));
  write("en/b.md", article(2, true, "New text."));
  commit();
  const sent = putRequest(1, `---\ntitle: "Article 1"\npublished: true\n---\n\nNew text.\n`);

  const { status, stderr, requests } = publish(before, ["en/a.md", "en/b.md"], {
    writeAnswers: [tooManyRequests, tooManyRequests, tooManyRequests, tooManyRequests],
  });

  assert.equal(status, 1);
  assert.match(stderr, /devto\.mjs: PUT \/articles\/1 failed with HTTP 429: Rate limit reached/);
  assert.deepEqual(requests, [listRequest, sent, { waitMs: 2000 }, sent, { waitMs: 4000 }, sent, { waitMs: 8000 }, sent]);
});
