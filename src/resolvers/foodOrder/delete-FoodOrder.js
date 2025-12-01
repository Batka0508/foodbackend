import { FoodOrder } from "../../model/foodOrder-model.js";
export const deleteFoodOrder = async (req, res) => {
  const id = req.body.id;

  const deleteFoodOrder = await FoodOrder.findByIdAndDelete(id);
  res
    .status(200)
    .json({ message: "Category deleted successfully", deleteFoodOrder });
};
