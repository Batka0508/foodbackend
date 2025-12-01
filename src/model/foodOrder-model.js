import mongoose from "mongoose";

const FoodOrderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  foodItems: [
    {
      foodId: String,
      quantity: Number,
    },
  ],
  totalPrice: Number,
  status: { type: String, default: "pending" },
  createdAt: { type: Date, default: Date.now },
});

export const FoodOrder = mongoose.model("FoodOrder", FoodOrderSchema);
