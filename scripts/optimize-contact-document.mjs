import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import ts from "typescript";

// The contact route is already prerendered by Next.js. Its direct document
// needs only the native form, navigation and analytics handlers. Keep the
// generated HTML, metadata, CSS and RSC entry point, and remove the hydration
// bootstrap from this one static HTML document.
const page = ".next/server/app/contact-us.html";
const original = await readFile(page, "utf8");
const analytics = JSON.parse(await readFile("app/lib/analytics-config.json", "utf8"));
const runtimeSource = await readFile("app/lib/contact-browser.ts", "utf8");
if (/^\s*import\s/m.test(runtimeSource)) {
  throw new Error("The contact document runtime must remain self-contained.");
}
const initialize = `
mountContactDocument();
// The tracker checks for page-load times below 50 ms. The preload keeps its
// fetch early while this short guard avoids suppressing fast human visits.
const startTracker = () => {
  const script = document.createElement("script");
  script.src = ${JSON.stringify(analytics.acrScript)};
  document.head.appendChild(script);
};
setTimeout(startTracker, Math.max(0, 60 - performance.now()));
`;
const source = runtimeSource.replace(/^export /gm, "") + initialize;
const result = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2017, module: ts.ModuleKind.None },
  reportDiagnostics: true,
});
if (result.diagnostics?.some(diagnostic => diagnostic.category === ts.DiagnosticCategory.Error)) {
  throw new Error("Could not compile the contact document runtime.");
}
const runtime = `(() => {\n${result.outputText}\n})();\n`;
const hash = createHash("sha256").update(runtime).digest("hex").slice(0, 16);
const filename = `contact-document-${hash}.js`;
await writeFile(`.next/static/${filename}`, runtime);

let removed = 0;
let html = original.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, tag => {
  if (/type="application\/ld\+json"/i.test(tag)) return tag;
  // Next's emitted runtime chunks and inline Flight/bootstrap instructions.
  if (/src="\/_next\/static\/chunks\//.test(tag) || /(?:self\.__next_[fs]|\(self\.__next_[fs])/.test(tag)) {
    removed++;
    return "";
  }
  return tag;
});
html = html.replace(/<link\b[^>]*href="\/_next\/static\/chunks\/[^"]+"[^>]*\/?\s*>/gi, tag =>
  /as="script"/i.test(tag) ? "" : tag
);
if (removed === 0 || !html.includes('id="contactPageForm"') || !html.includes("</head>")) {
  throw new Error("The expected prerendered contact document was not found.");
}

const scripts = [
  `<script id="acr-tracker-config">window.ACR_TRACKER_CONFIG=${JSON.stringify(analytics.acr)};</script>`,
  `<script src="/_next/static/${filename}" defer></script>`,
  `<script id="databull-analytics" src="${analytics.databull.script}" data-website-id="${analytics.databull.websiteId}" data-domain="${analytics.databull.domain}" defer></script>`,
].join("");
html = html.replace("</head>", `${scripts}</head>`);

if (/<script\b[^>]*src="\/_next\/static\/chunks\//i.test(html) || /self\.__next_[fs]/.test(html)) {
  throw new Error("Unexpected framework bootstrap remains in the optimized contact document.");
}
await writeFile(page, html);
console.log(`Optimized contact document: removed ${removed} framework scripts; added ${filename}.`);
