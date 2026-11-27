import { getDb, serialize } from "./_lib/mongo.js";

const demo = {
  mode: "demo",
  summary: {
    vehicles: 1284,
    owners: 936,
    violations: 4821,
    challans: 3760,
    paid: 2914,
    unpaid: 846,
    revenue: 1842600,
    appeals: 42
  },
  trends: [58, 72, 64, 86, 78, 92, 104, 98, 112, 127, 119, 136],
  trendLabels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  commonViolations: [
    { label: "Speeding", count: 1420, share: 32 },
    { label: "Signal jumping", count: 976, share: 22 },
    { label: "No helmet", count: 734, share: 17 },
    { label: "Wrong parking", count: 621, share: 14 },
    { label: "Other", count: 1070, share: 15 }
  ],
  activity: [
    { title: "Challan CH-2026-8491 paid", meta: "UPI payment · 4 min ago", tone: "success" },
    { title: "Appeal AP-0042 needs review", meta: "Rajiv Chowk · 18 min ago", tone: "warning" },
    { title: "New violation recorded", meta: "MG Road · 41 min ago", tone: "info" },
    { title: "Evidence uploaded to V-2901", meta: "Camera 14 · 1 hr ago", tone: "neutral" }
  ]
};

export default async function handler(_req, res) {
  try {
    const db = await getDb();
    if (!db) return res.status(200).json(demo);

    const [vehicles, owners, violations, challans, paid, appeals, monthly, common] = await Promise.all([
      db.collection("vehicles").countDocuments(),
      db.collection("owners").countDocuments(),
      db.collection("violations").countDocuments(),
      db.collection("challans").countDocuments(),
      db.collection("payments").aggregate([{ $group: { _id: null, total: { $sum: "$amount" } } }]).toArray(),
      db.collection("appeals").countDocuments({ status: { $in: ["Pending", "Under review"] } }),
      db.collection("violations").aggregate([
        { $match: { occurredAt: { $exists: true } } },
        { $group: { _id: { $month: "$occurredAt" }, count: { $sum: 1 } } },
        { $sort: { "_id": 1 } }
      ]).toArray(),
      db.collection("violations").aggregate([
        { $group: { _id: "$type", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 }
      ]).toArray()
    ]);

    const paidCount = await db.collection("challans").countDocuments({ status: "Paid" });
    const challanCount = challans || 0;
    return res.status(200).json(serialize({
      mode: "mongodb",
      summary: {
        vehicles,
        owners,
        violations,
        challans: challanCount,
        paid: paidCount,
        unpaid: Math.max(challanCount - paidCount, 0),
        revenue: paid[0]?.total || 0,
        appeals
      },
      trends: monthly.map((item) => item.count),
      trendLabels: monthly.map((item) => `M${item._id}`),
      commonViolations: common.map((item, index) => ({ label: item._id || "Unclassified", count: item.count, share: Math.round(item.count / Math.max(violations, 1) * 100), rank: index + 1 })),
      activity: []
    }));
  } catch (error) {
    return res.status(200).json({ ...demo, mode: "demo-fallback", warning: error.message });
  }
}
