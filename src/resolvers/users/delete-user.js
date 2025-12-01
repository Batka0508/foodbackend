import { userModel } from "../../model/user-model.js";

export const deleteUser = async (req, res) => {
  const id = req.body.id;

  const deletedUser = await userModel.findByIdAndDelete(id);
  res.status(200).json({ message: "User deleted successfully", deletedUser });
};
