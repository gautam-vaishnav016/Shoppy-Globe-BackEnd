import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";

/**
 * ADD TO CART
 */
export const addToCart = async (req, res) => {
  try {
    // Extract product ID and quantity from the request body for cart operations
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    if (!productId || !quantity || quantity < 1) {
      return res.status(400).json({
        message: "Invalid productId or quantity",
      });
    }
    // Verify that the product exists in the database before adding to cart
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stockQuantity < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    // Check if there is already an existing cart item for this user and product combination
    let cartItem = await Cart.findOne({ userId, productId });

    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = await Cart.create({
        userId,
        productId,
        quantity,
      });
    }

    res.status(200).json({
      message: "Product added to cart",
      cartItem,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Cannot add to cart" });
  }
};

/**
 * UPDATE CART
 */
export const updateCart = async (req, res) => {
  try {
    const productId = req.params.id;
    const { quantity } = req.body;
    const userId = req.user.id;
    // Validate that the requested quantity is at least one before processing
    if (!quantity || quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be at least 1",
      });
    }
    // Find and update the existing cart item with the new quantity
    const cartItem = await Cart.findOneAndUpdate(
      { userId, productId },
      { quantity },
      { new: true }
    );

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }
    // Send a successful response after updating the cart item
    res.status(200).json({
      message: "Cart updated successfully",
      cartItem,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * DELETE CART ITEM
 */
export const deleteCart = async (req, res) => {
  try {
    // Extract the product ID from the URL parameters for cart item identification
    const productId = req.params.id;
    const userId = req.user.id;

    const cartItem = await Cart.findOneAndDelete({
      userId,
      productId,
    });
    // Check if the cart item was successfully found and deleted
    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    res.status(200).json({
      message: "Cart item deleted successfully",
    });
  } catch (error) {
    // Log any database errors that occur during the cart deletion process
    res.status(500).json({ message: "Internal server error" });
  }
};