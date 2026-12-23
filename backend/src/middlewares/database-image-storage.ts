import { NextFunction, Request, Response } from "express";
import type { StorageEngine } from "multer";
import { StoredImageModel } from "../models/stored-image.model";

export function createDatabaseImageStorage(folder: string, createName: (originalName: string) => string): StorageEngine {
  return {
    _handleFile(_req, file, callback) {
      const chunks: Buffer[] = [];
      file.stream.on("data", (chunk: Buffer) => chunks.push(chunk));
      file.stream.on("error", callback);
      file.stream.on("end", async () => {
        const data = Buffer.concat(chunks);
        const filename = createName(file.originalname);
        // multer reports the size error itself when a file is cut off.
        if ((file.stream as unknown as { truncated?: boolean }).truncated) {
          callback(null, { filename, size: data.length });
          return;
        }
        try {
          await StoredImageModel.create({ path: `/uploads/${folder}/${filename}`, contentType: file.mimetype, data });
          callback(null, { filename, size: data.length });
        } catch (error) {
          callback(error);
        }
      });
    },
    _removeFile(_req, file, callback) {
      StoredImageModel.deleteOne({ path: `/uploads/${folder}/${file.filename}` }).then(() => callback(null), callback);
    },
  };
}

export async function sendStoredImage(req: Request, res: Response, next: NextFunction) {
  const image = await StoredImageModel.findOne({ path: req.path });
  if (!image) return next();

  res.setHeader("Content-Type", image.contentType);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  return res.end(image.data);
}
