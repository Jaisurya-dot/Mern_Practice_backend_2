import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]); // Forces reliable DNS resolution

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Check if MONGO_URI is defined to avoid "undefined" errors
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in your environment variables");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); 
  }   
}; 

export default connectDB;
