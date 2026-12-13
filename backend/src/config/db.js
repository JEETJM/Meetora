
const mongoose = require("mongoose");

const connectDB = async () => {
  if (!process.env.MONGO_URI ||
      process.env.MONGO_URI === "your_mongodb_connection_string") {
    console.log("MongoDB URI not configured yet.");
    return;
  }

  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
