import { randomBytes } from "crypto";
import mongoose, { Schema } from "mongoose";
import { setSecretKey } from "../configs/constant";

const appSecretSchema = new Schema({ _id: String, value: { type: String, required: true } });
const AppSecretModel = mongoose.model("AppSecret", appSecretSchema);

// Used online when JWT_SECRET is not set: the first start creates a random secret
// and every later start reads the same one, so logins stay valid.
export async function loadLoginSecret() {
  const secret = await AppSecretModel.findOneAndUpdate(
    { _id: "login" },
    { $setOnInsert: { value: randomBytes(48).toString("hex") } },
    { upsert: true, returnDocument: "after" },
  );
  if (!secret?.value) throw new Error("The login secret could not be loaded");
  setSecretKey(secret.value);
}
