import { getDb, serialize } from "./_lib/mongo.js";

const allowed = new Set(["vehicles", "violations", "challans", "payments", "appeals", "officers"]);

function collectionFromRequest(req) {
  const url = new URL(req.url, "http://localhost");
  return url.searchParams.get("collection") || "vehicles";
}

export default async function handler(req, res) {
  const collectionName = collectionFromRequest(req);
  if (!allowed.has(collectionName)) return res.status(400).json({ error: "Unsupported collection" });

  try {
    const db = await getDb();
    if (!db) return res.status(200).json({ mode: "demo", records: [] });
    const collection = db.collection(collectionName);

    if (req.method === "GET") {
      const limit = Math.min(Number(new URL(req.url, "http://localhost").searchParams.get("limit") || 50), 100);
      const records = await collection.find({}).sort({ createdAt: -1 }).limit(limit).toArray();
      return res.status(200).json({ mode: "mongodb", records: serialize(records) });
    }

    if (req.method === "POST") {
      const payload = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      const { _id, ...safePayload } = payload;
      const record = { ...safePayload, createdAt: new Date(), updatedAt: new Date() };
      const result = await collection.insertOne(record);
      return res.status(201).json({ mode: "mongodb", record: serialize({ ...record, _id: result.insertedId }) });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (error) {
    return res.status(500).json({ error: "Database operation failed", detail: error.message });
  }
}
