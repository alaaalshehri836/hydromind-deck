import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
const b64 = (p, m) => `data:${m};base64,` + readFileSync(p).toString("base64");
const assets = {
  logo: b64("public/deck/brand/uqu-logo.png", "image/png"),
  dashboard: b64("public/deck/media/dashboard-report.jpg", "image/jpeg"),
  alerts: b64("public/deck/media/alerts-report.jpg", "image/jpeg"),
  reports: b64("public/deck/media/reports-report.jpg", "image/jpeg"),
};
const r = await build({
  entryPoints: ["share/concept-src/entry.tsx"], bundle: true, minify: true, write: false, format: "iife",
  jsx: "automatic", target: "es2020", legalComments: "none",
  define: { "process.env.NODE_ENV": '"production"', __ASSETS__: JSON.stringify(assets) },
});
const js = r.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const html = `<!DOCTYPE html><html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>HydroMind – 3D data-centre concept</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>html,body{margin:0;height:100%;background:#000;overflow:hidden}#root{height:100%}</style></head>
<body><div id="root"></div><script>${js}</script></body></html>`;
writeFileSync("share/concept-3d.html", html);
console.log("bytes", html.length);
