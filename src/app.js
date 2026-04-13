import express from "express";

import productRoutes from "./routes/productRoute.js";
import cartRoutes from "./routes/cartRoute.js";
import authRoutes from "./routes/authRoute.js";

const app = express();

app.use(express.json());

// Register all API routes for different endpoints of the application
app.use("/products", productRoutes);
app.use("/cart", cartRoutes);
app.use("/", authRoutes);

export default app;