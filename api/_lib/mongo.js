import { MongoClient } from "mongodb";

let cached = globalThis.__smartChallanMongo;
if (!cached) {
  cached = globalThis.__smartChallanMongo = { client: null, promise: null };
}

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (cached.client) {
    return cached.client.db(process.env.MONGODB_DB || "smart_challan");
  }

  if (!cached.promise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 8,
      serverSelectionTimeoutMS: 3500,
      connectTimeoutMS: 3500
    });
    cached.promise = client.connect().then((connected) => {
      cached.client = connected;
      return connected;
    }).catch((error) => {
      cached.promise = null;
      throw error;
    });
  }

  const client = await cached.promise;
  return client.db(process.env.MONGODB_DB || "smart_challan");
}

export function serialize(value) {
  return JSON.parse(JSON.stringify(value, (_, current) => {
    if (current && typeof current === "object" && current._bsontype === "ObjectId") {
      return current.toString();
    }
    return current;
  }));
}
