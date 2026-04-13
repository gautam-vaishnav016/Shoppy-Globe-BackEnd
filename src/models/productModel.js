import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      // Remove whitespace from both ends of the product name string
    },
    price: {
      type: Number,
      // Ensure price cannot be negative and must be provided
      required: true,
      min: 0,
    },
    description: {
      type: String,
      // Remove whitespace from both ends of the description string
      required: true,
      trim: true,
    },
    category: {
      type: String,
      // Remove whitespace from both ends of the category string
      required: true,
      trim: true,
    },
    stockQuantity: {
      type: Number,
      // Ensure stock quantity cannot be negative and must be provided
      required: true,
      min: 0,
    },
    image: {
      type: String,
      // Image URL is required for product display purposes
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);