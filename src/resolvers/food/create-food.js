import { Food } from "../../model/food-model.js";

export const createFood = async (req, res) => {
  try {
    const newFood = req.body;
    const createdFood = await Food.create(newFood);

    res.status(200).json({
      message: "Food created successfully",
      createdFood,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating food",
      error: error.message,
    });
  }
};
