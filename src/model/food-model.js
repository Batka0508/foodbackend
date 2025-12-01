import mongoose from "mongoose";
const { Schema, model } = mongoose;

const foodSchema = new Schema({
  foodname: { type: String },
  price: { type: Number },
  image: { type: String },
  ingredients: { type: String },
  category: { type: mongoose.Schema.ObjectId, ref: "FoodCategory" },
});

export const Food = mongoose.model("Food", foodSchema);
