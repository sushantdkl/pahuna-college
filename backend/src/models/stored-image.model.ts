import mongoose, { Schema } from "mongoose";

// Uploaded photos on Vercel, where files written to disk are lost.
const storedImageSchema = new Schema(
  {
    path: { type: String, required: true, unique: true },
    contentType: { type: String, required: true },
    data: { type: Buffer, required: true },
  },
  { timestamps: true },
);

export const StoredImageModel = mongoose.model("StoredImage", storedImageSchema);
