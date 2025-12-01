import { FoodCategory } from "../../model/foodCategory-model.js";

export const getFoodCategory = async (req, res) => {
  try {
    const foodCategory = await FoodCategory.find();
    res.status(200).json(foodCategory);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch foods", error: error.message });
  }
};
