import { FoodCategory } from "../../model/foodCategory-model.js";
export const updateFoodCategory = async (req, res) => {
  const data = req.body;
  const updateFoodCategory = await FoodCategory.findByIdAndUpdate(data.id, {
    food: data.food,
    price: data.price,
    Image: data.Image,
    category: data.category,
  });
  res
    .status(200)
    .json({ message: "FoodCategory updated successfully", updateFoodCategory });
};
