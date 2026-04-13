import mongoose from "mongoose";

// Define the schema for cart items that will be stored in the database
const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      // Reference to the User document using ObjectId for establishing relationship
      required: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      // Reference to the Product document using ObjectId for establishing relationship
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      // Ensure quantity is always at least 1 to prevent invalid cart items
      min: 1,
    },
  },
  { timestamps: true }
);
// Create and export the Cart model based on the defined schema
export default mongoose.model("Cart", cartSchema);