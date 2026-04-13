import Product from "../models/productModel.js";

/**
 * ADD PRODUCT
 */
export const addProduct = async (req, res) => {
  try {
  
    const product = await Product.create(req.body);

    res.status(201).json({
      message: "Product added successfully ✅",
      product,
    });
  } catch (error) {
    console.error("Error adding product:", error);

    res.status(500).json({
      message: "Error adding product",
      error: error.message,
    });
  }
};

/**
 * GET ALL PRODUCTS
 */
export const getAllProducts = async (req, res) => {
  try {
    // This line of code uses the Mongoose 'find' method to retrieve all products from the database. 
    // The 'find' method returns a promise that resolves to an array of product documents.
    const products = await Product.find();

    res.status(200).json({
      // The 'count' property is used to display the total number of products retrieved from the database.
      // The 'products' property contains the actual array of product documents.
      count: products.length,
      products,
    });
  } catch (error) {
    // If an error occurs while fetching products from the database, this line of code logs the error to the console for debugging purposes.
    console.error("Error fetching products:", error);
    res.status(500).json({
      message: "Error fetching products",
    });
  }
};

/**
 * GET PRODUCT BY ID
 */
export const getProductById = async (req, res) => {
  try {
    const productId = req.params.id;

    const product = await Product.findById(productId);
    // Check if the product exists in the database before returning it
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("Error fetching product:", error);

    // Handle invalid MongoDB ObjectId format errors specifically
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }
    // Return a generic server error for other types of exceptions
    res.status(500).json({
      message: "Error fetching product",
    });
  }
};