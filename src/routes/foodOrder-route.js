import express from "express";

import { createFoodOrder } from "../resolvers/foodOrder/create-FoodOrder.js";
import { deleteFoodOrder } from "../resolvers/foodOrder/delete-FoodOrder.js";
import { getFoodorder } from "../resolvers/foodOrder/get-FoodOrder.js";

import { updateFoodOrder } from "../resolvers/foodOrder/update-FoodOrder.js";

const orderRouter = express.Router();

orderRouter.post("/", createFoodOrder);
orderRouter.delete("/", deleteFoodOrder);
orderRouter.get("/", getFoodorder);
orderRouter.patch("/", updateFoodOrder);

export default orderRouter;
