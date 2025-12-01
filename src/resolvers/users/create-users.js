import { userModel } from "../../model/user-model.js";

export const createUser = async (req, res) => {
  const newUser = req.body;

  const createdUser = await userModel.create(newUser);
  res.status(200).json(createdUser);
};
