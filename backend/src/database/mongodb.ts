import mongoose from "mongoose";
import { MONGODB_URL } from "../configs/constant";

export const connectToMongoDB = async (): Promise<void> => {
  try {
    // All repository calls use this shared Mongoose connection to reach the Pahuna users collection.
    // Atlas links often have no database name, and MongoDB would then use "test".
    const hasDatabaseName = /^mongodb(\+srv)?:\/\/[^/]+\/[^?]+/.test(MONGODB_URL);
    await mongoose.connect(MONGODB_URL, hasDatabaseName ? {} : { dbName: "pahuna_college" });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
};
