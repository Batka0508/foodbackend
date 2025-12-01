import { Food } from "../../model/food-model.js";
export const updateFood = async (req, res) => {
  const data = req.body;
  const updateFood = await Food.findByIdAndUpdate(data.id, {
    food: data.food,
    price: data.price,
    Image: data.Image,
    category: data.category,
  });
  res.status(200).json({ message: "Food updated successfully", updateFood });
};
