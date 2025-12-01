import express from "express";
import { createUser } from "../resolvers/users/create-users.js";
import { getUsers } from "../resolvers/users/get-users.js";
import { deleteUser } from "../resolvers/users/delete-user.js";
import { updateUser } from "../resolvers/users/update-users.js";

export const userRouter = express.Router();

userRouter.get("/", getUsers);
userRouter.post("/", createUser);
userRouter.delete("/", deleteUser);
userRouter.put("/", updateUser);
