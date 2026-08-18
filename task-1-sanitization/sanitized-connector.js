const { MongoClient } = require("mongodb");

async function connectToDatabase() {
  const dbUri = process.env.DATABASE_URI;

  if (!dbUri) {
    throw new Error("DATABASE_URI environment variable is required");
  }

  const client = new MongoClient(dbUri);

  await client.connect();

  return client;
}

module.exports = { connectToDatabase };