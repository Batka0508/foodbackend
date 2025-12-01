import { FoodCategory } from "../../model/foodCategory-model.js";

export const deleteFoodCategory = async (req, res) => {
  const id = req.body.id;

  const deleteFoodCategory = await FoodCategory.findByIdAndDelete(id);
  res
    .status(200)
    .json({ message: "Category deleted successfully", deleteFoodCategory });
};
