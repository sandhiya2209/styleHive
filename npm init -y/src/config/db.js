// src/config/db.js
// Connects to MongoDB. Called once when the server starts.
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("✅  MongoDB connected → " + conn.connection.host);
  } catch (err) {
    console.error("❌  MongoDB error: " + err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
