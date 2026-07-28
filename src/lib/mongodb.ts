import mongoose from "mongoose";
import dns from "node:dns";

if (process.env.NODE_ENV !== "production") {
  dns.setServers(["1.1.1.1", "8.8.8.8"]);
}

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Set MONGODB_URI in .env.local before using database-backed features.");
}

const globalForMongo = global as typeof globalThis & {
  mongooseConnection?: Promise<typeof mongoose>;
};

async function resolvableMongoUri(uri: string) {
  if (!uri.startsWith("mongodb+srv://")) return uri;
  const match = uri.match(/^mongodb\+srv:\/\/([^@]+)@([^/]+)(\/.*)?$/);
  if (!match) return uri;
  const [, credentials, hostname, tail = "/"] = match;
  const resolver = new dns.promises.Resolver();
  resolver.setServers(["1.1.1.1", "8.8.8.8"]);
  const [records, txtRecords] = await Promise.all([
    resolver.resolveSrv(`_mongodb._tcp.${hostname}`),
    resolver.resolveTxt(hostname).catch(() => []),
  ]);
  const hosts = records.map(record => `${record.name}:${record.port}`).join(",");
  const txtOptions = txtRecords.flat().join("");
  const separator = tail.includes("?") ? "&" : "?";
  const options = [txtOptions, "tls=true"].filter(Boolean).join("&");
  return `mongodb://${credentials}@${hosts}${tail}${separator}${options}`;
}

export const connectToDatabase = () => {
  if (!globalForMongo.mongooseConnection) {
    // The Windows development resolver intermittently rejects Atlas SRV lookups.
    // Set reliable DNS resolvers immediately before the driver resolves the cluster.
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
    globalForMongo.mongooseConnection = resolvableMongoUri(MONGODB_URI).then(uri => mongoose.connect(uri, { bufferCommands: false })).catch((error) => {
      globalForMongo.mongooseConnection = undefined;
      throw error;
    });
  }
  return globalForMongo.mongooseConnection;
};
