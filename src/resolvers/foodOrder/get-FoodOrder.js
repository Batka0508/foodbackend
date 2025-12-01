import { FoodOrder } from "../../model/foodOrder-model.js";
export const getFoodorder = async (req, res) => {
  try {
    const foodOrder = await FoodOrder.find();
    res.status(200).json(FoodOrder);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch foods", error: error.message });
  }
};
