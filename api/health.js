export default function handler(_req, res) {
  res.status(200).json({
    ok: true,
    service: "smart-challan-api",
    database: process.env.MONGODB_URI ? "configured" : "demo-mode",
    timestamp: new Date().toISOString()
  });
}
