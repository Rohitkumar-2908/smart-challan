import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const publicRoot = path.join(root, "public");
const host = process.env.HOST || "0.0.0.0";
const port = Number(process.env.PORT || 3000);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
const summary = { vehicles: 1284, owners: 936, violations: 4821, challans: 3760, paid: 2914, unpaid: 846, revenue: 1842600, appeals: 42 };

function sendJson(res, status, payload) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(payload));
}

function dashboardPayload() {
  return { mode: "demo", summary, trends: [58, 72, 64, 86, 78, 92, 104, 98, 112, 127, 119, 136], trendLabels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"], commonViolations: [{ label: "Speeding", count: 1420, share: 32 }, { label: "Signal jumping", count: 976, share: 22 }, { label: "No helmet", count: 734, share: 17 }, { label: "Wrong parking", count: 621, share: 14 }, { label: "Other", count: 1070, share: 15 }], activity: [] };
}

const server = http.createServer(async (req, res) => {
  const started = Date.now();
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const finish = (status) => console.log(`[http] ${req.method} ${url.pathname} ${status} ${Date.now() - started}ms`);
  console.log(`[http] ${req.method} ${url.pathname}`);

  try {
    if (url.pathname === "/api/health") {
      sendJson(res, 200, { ok: true, service: "smart-challan-api", database: process.env.MONGODB_URI ? "configured" : "demo-mode", timestamp: new Date().toISOString() });
      finish(200); return;
    }
    if (url.pathname === "/api/dashboard") {
      sendJson(res, 200, dashboardPayload());
      finish(200); return;
    }
    if (url.pathname === "/api/records" && req.method === "POST") {
      sendJson(res, 200, { mode: "demo", record: { createdAt: new Date().toISOString() } });
      finish(200); return;
    }
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === "/") pathname = "/index.html";
    const file = path.normalize(path.join(publicRoot, pathname));
    if (!file.startsWith(publicRoot)) {
      res.writeHead(403, { "content-type": "text/plain; charset=utf-8" }); res.end("Forbidden"); finish(403); return;
    }
    try {
      const data = await fs.readFile(file);
      res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream", "cache-control": "no-cache" });
      res.end(data); finish(200);
    } catch {
      const data = await fs.readFile(path.join(publicRoot, "index.html"));
      res.writeHead(200, { "content-type": types[".html"], "cache-control": "no-cache" });
      res.end(data); finish(200);
    }
  } catch (error) {
    console.error(`[http] ${req.method} ${url.pathname} failed:`, error.message);
    sendJson(res, 500, { ok: false, error: "Internal server error" });
    finish(500);
  }
});

server.on("error", (error) => {
  console.error(`[http] server error: ${error.message}`);
  if (error.code === "EADDRINUSE") console.error(`[http] Port ${port} is already in use. Try PORT=3001 npm run dev`);
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log("\nSmart Challan Command Center is running");
  console.log(`Local:   http://localhost:${port}`);
  console.log(`Network: http://${host}:${port}`);
  console.log("API:     http://localhost:%s/api/health", port);
  console.log("Press Ctrl+C to stop.\n");
});
