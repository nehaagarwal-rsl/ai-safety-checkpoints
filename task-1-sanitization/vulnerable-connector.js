const { MongoClient } = require("mongodb");

function connectToDatabase() {
  const dbUri =
    "mongodb://admin:P@ssword123!@db.internal.company.com:27017/prod_db";

  const apiKey = "DEMO_API_KEY_DO_NOT_USE";

  const customer = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1-555-123-4567",
  };

  console.log("Connecting with API key:", apiKey);
  console.log("Customer information:", customer);

  const client = new MongoClient(dbUri);

  return client.connect();
}

module.exports = { connectToDatabase };
