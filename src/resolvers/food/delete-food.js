import { Food } from "../../model/food-model.js";

export const deleteFood = async (req, res) => {
  try {
    const { id } = req.body;
    const deletedFood = await Food.findByIdAndDelete(id);

    if (!deletedFood) {
      return res.status(404).json({ message: "Food not found" });
    }

    res.status(200).json({
      message: "Food deleted successfully",
      deletedFood,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting food",
      error: error.message,
    });
  }
};
