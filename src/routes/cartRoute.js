import express from "express";
import {
  addToCart,
  updateCart,
  deleteCart,
} from "../controllers/cartController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

//comment
const cartRouter = express.Router();

//comment
cartRouter.post("/add", authMiddleware, addToCart);
cartRouter.put("/:id", authMiddleware, updateCart);
cartRouter.delete("/:id", authMiddleware, deleteCart);

export default cartRouter;