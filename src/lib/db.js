import { MongoClient } from "mongodb";

// One MongoDB connection for the whole Next.js app.
// In development, keep it on `globalThis` so hot-reload doesn't open new connections.
const globalForMongo = globalThis;

export const client =
  globalForMongo._mongoClient ?? new MongoClient(process.env.MONGODB_URI);

if (process.env.NODE_ENV !== "production") globalForMongo._mongoClient = client;

// Uses the database name from MONGODB_URI ("estate-zone")
export const db = client.db();
