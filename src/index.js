import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { userRouter } from "./routes/users.js";
import { foodsRouter } from "./routes/food.js";
import categoryRouter from "./routes/foodCategory-route.js";
import orderRouter from "./routes/foodOrder-route.js";

const app = express();
const PORT = 8000;
app.use(express.json());
app.use(cors());
app.use("/users", userRouter);
app.use("/food", foodsRouter);
app.use("/category", categoryRouter);
app.use("/order", orderRouter);

app.use(express.json());

mongoose
  .connect("mongodb+srv://batka:batka1111@food.d2t5fg9.mongodb.net/")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error(" Connection error:", err));

app.listen(PORT, () => {
  console.log(`server starting http://localhost:${PORT}`);
});
