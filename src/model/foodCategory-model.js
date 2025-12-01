import mongoose from "mongoose";

const FoodCategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
});

export const FoodCategory = mongoose.model("FoodCategory", FoodCategorySchema);
