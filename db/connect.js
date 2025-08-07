const { MongoClient } = require("mongodb");
require("dotenv").config();

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

let db;

async function connectDB() {
  try {
    await client.connect();
    db = client.db("hobbyhubDB");
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("❌ DB connection error:", error);
  }
}

function getDB() {
  return db;
}

module.exports = { connectDB, getDB };
