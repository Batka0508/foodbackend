import { FoodCategory } from "../../model/foodCategory-model.js";

export const createFoodCategory = async (req, res) => {
  const newFoodCategory = req.body;

  const createFoodCategory = await FoodCategory.create(newFoodCategory);
  res.status(200).json(createFoodCategory);
};
