import { FoodOrder } from "../../model/foodOrder-model.js";

export const createFoodOrder = async (req, res) => {
  try {
    const newFoodOrder = req.body;
    const createdFoodOrder = await FoodOrder.create(newFoodOrder);

    res.status(200).json({
      message: "Food created successfully",
      createdFoodOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating food",
      error: error.message,
    });
  }
};
