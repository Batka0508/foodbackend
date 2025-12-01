import express from "express";
import { createFood } from "../resolvers/food/create-food.js";
import { deleteFood } from "../resolvers/food/delete-food.js";
import { updateFood } from "../resolvers/food/update-food.js";
import { getFood } from "../resolvers/food/food-users.js";

export const foodsRouter = express.Router();
foodsRouter.post("/", createFood);
foodsRouter.delete("/", deleteFood);
foodsRouter.put("/", updateFood);
foodsRouter.get("/", getFood);
