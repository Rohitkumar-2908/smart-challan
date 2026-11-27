import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const publicRoot = path.join(root, "public");
const port = Number(process.env.PORT || 3000);
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
const summary = { vehicles: 1284, owners: 936, violations: 4821, challans: 3760, paid: 2914, unpaid: 846, revenue: 1842600, appeals: 42 };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  if (url.pathname === "/api/health") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify({ ok: true, service: "smart-challan-api", database: process.env.MONGODB_URI ? "configured" : "demo-mode" }));
  }
  if (url.pathname === "/api/dashboard") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify({ mode: "demo", summary, trends: [58,72,64,86,78,92,104,98,112,127,119,136], trendLabels: ["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"], commonViolations: [{ label: "Speeding", count: 1420, share: 32 }, { label: "Signal jumping", count: 976, share: 22 }, { label: "No helmet", count: 734, share: 17 }, { label: "Wrong parking", count: 621, share: 14 }, { label: "Other", count: 1070, share: 15 }], activity: [] }));
  }
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === "/") pathname = "/index.html";
  const file = path.normalize(path.join(publicRoot, pathname));
  if (!file.startsWith(publicRoot)) {
    res.writeHead(403); return res.end("Forbidden");
  }
  try {
    const data = await fs.readFile(file);
    res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream", "cache-control": "no-cache" });
    res.end(data);
  } catch {
    const data = await fs.readFile(path.join(publicRoot, "index.html"));
    res.writeHead(200, { "content-type": "text/html", "cache-control": "no-cache" });
    res.end(data);
  }
});

server.listen(port, "0.0.0.0", () => console.log(`Smart Challan running on http://0.0.0.0:${port}`));
