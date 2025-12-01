import express from "express";
import { createFoodCategory } from "../resolvers/category/create-FoodCategory.js";
import { getFoodCategory } from "../resolvers/category/get-FoodCategory.js";
import { updateFoodCategory } from "../resolvers/category/update-FoodCategory.js";
import { deleteFoodCategory } from "../resolvers/category/delete-FoodCategory.js";

const categoryRouter = express.Router();

categoryRouter.get("/", getFoodCategory);
categoryRouter.post("/", createFoodCategory);
categoryRouter.patch("/", updateFoodCategory);
categoryRouter.delete("/", deleteFoodCategory);

export default categoryRouter;
