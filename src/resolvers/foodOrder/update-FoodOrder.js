import { FoodOrder } from "../../model/foodOrder-model.js";
export const updateFoodOrder = async (req, res) => {
  const data = req.body;
  const updateFoodOrder = await FoodOrder.findByIdAndUpdate(data.id, {
    food: data.food,
    price: data.price,
    Image: data.Image,
    category: data.category,
  });
  res
    .status(200)
    .json({ message: "FoodCategory updated successfully", updateFoodOrder });
};
