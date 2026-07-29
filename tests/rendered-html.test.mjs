import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set(
    "test",
    `${process.pid}-${Date.now()}-${path.replaceAll("/", "-")}`,
  );
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the official support home", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Launch the Ship — Support &amp; Privacy/);
  assert.match(html, /Clear the runway\. Launch the ship\./i);
  assert.match(html, /href="\/support"/);
  assert.match(html, /href="\/privacy"/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|Your site is taking shape/);
});

test("server-renders support and privacy resources", async () => {
  const [supportResponse, privacyResponse] = await Promise.all([
    render("/support"),
    render("/privacy"),
  ]);

  assert.equal(supportResponse.status, 200);
  assert.equal(privacyResponse.status, 200);

  const [supportHtml, privacyHtml] = await Promise.all([
    supportResponse.text(),
    privacyResponse.text(),
  ]);

  assert.match(supportHtml, /Why does an extra hint say/);
  assert.match(supportHtml, /yuanjierong02@gmail\.com/);
  assert.match(privacyHtml, /Effective July 29, 2026/);
  assert.match(privacyHtml, /Device identifiers/);
  assert.match(privacyHtml, /policies\.google\.com\/privacy/);
});

test("removes disposable starter assets and dependencies", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /codex-preview|SkeletonPreview|_sites-preview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview|_sites-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await assert.rejects(
    access(new URL("../app/_sites-preview", templateRoot)),
  );
});
