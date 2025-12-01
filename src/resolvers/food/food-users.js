import { Food } from "../../model/food-model.js";

export const getFood = async (req, res) => {
  try {
    const foods = await Food.find();
    res.status(200).json(foods);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch foods", error: error.message });
  }
};
