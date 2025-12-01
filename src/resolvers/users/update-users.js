import { userModel } from "../../model/user-model.js";
export const updateUser = async (req, res) => {
  const data = req.body;
  const updateUser = await userModel.findByIdAndUpdate(data.id, {
    username: data.username,
    phoneNumber: data.phoneNumber,
    email: data.email,
  });
  res.status(200).json({ message: "User updated successfully", updateUser });
};
