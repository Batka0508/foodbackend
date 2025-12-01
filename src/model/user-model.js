import mongoose from "mongoose";
const { Schema, model } = mongoose;

const userSchema = new Schema({
  id: mongoose.Types.ObjectId,
  username: { type: String },
  phoneNumber: { type: Number },
  email: { type: String },
  address: { type: String },
});

export const userModel = mongoose.model("User", userSchema);
