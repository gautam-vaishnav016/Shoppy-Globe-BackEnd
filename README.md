## ShoppeGlobal-Backend
A comprehensive e-commerce backend API built with Node.js, Express, and MongoDB. This project provides robust user authentication, product management, and shopping cart functionality for modern e-commerce applications.

## 🚀 Features
User Authentication: Secure registration and login with JWT tokens
Product Management: CRUD operations for products with validation
Shopping Cart: Add, update, and remove items from user carts
Database Integration: MongoDB with Mongoose ODM
Security: Password hashing with bcrypt and JWT authentication
Input Validation: Comprehensive validation for user inputs and product data

## 📋 Prerequisites
Node.js (v14 or higher)
MongoDB (local or cloud instance)
npm or yarn package manager

## 🛠️ Installation
Clone the repository

git clone https://github.com/gautam-vaishnav016/Shoppy-Globe-BackEnd
cd ShoppeGlobal-Backend
Install dependencies

npm install
Set up environment variables Create a .env file in the root directory:
PORT=8000


## 🏃‍♂️ Running the Application
Development mode

npm run dev
Production mode

npm start
The server will start on port 3000 (or the port specified in your .env file).

## 📚 API Documentation
Base URL
http://localhost:8000
🔐 User Routes
Register User
Endpoint: POST /register
Description: Creates a new user account with validation
Request Body:
{
  "name": "Gautam",
  "email": "gtm@gmail.com",
  "password": "Password123!"
}
Response:
{
  "message": "User registered successfully. Please login to continue."
}
Login User
Endpoint: POST /login
Description: Authenticates user and returns JWT token
Request Body:
{
  "email": "gtm@gamil.com",
  "password": "Password123!"
}
Response:
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64a1b2c3d4e5f6789012345",
    "name": "Gautam",
    "email": "gtm@gmail.com"
  }
}
📦 Product Routes
Get All Products
Endpoint: GET /products
Description: Retrieves all products from the database
Response:
{
  "count": 10,
  "products": [
    {
      "_id": "64a1b2c3d4e5f6789012345",
      "name": "Product Name",
      "price": 99.99,
      "description": "Product description",
      "category": "Electronics",
      "stockQuantity": 50,
      "image": "product-image-url.jpg",
      "createdAt": "2023-07-01T10:00:00.000Z",
      "updatedAt": "2023-07-01T10:00:00.000Z"
    }
  ]
}
Get Product by ID
Endpoint: GET /products/:id
Description: Retrieves a specific product by its ID
Parameters: id (string) - Product ID
Response:
{
  "_id": "64a1b2c3d4e5f6789012345",
  "name": "Product Name",
  "price": 99.99,
  "description": "Product description",
  "category": "Electronics",
  "stockQuantity": 50,
  "image": "product-image-url.jpg",
  "createdAt": "2023-07-01T10:00:00.000Z",
  "updatedAt": "2023-07-01T10:00:00.000Z"
}
🛒 Cart Routes
All cart routes require JWT authentication in the Authorization header: Bearer <token>

Add to Cart
Endpoint: POST /cart
Description: Adds a product to the user's cart
Headers: Authorization: Bearer <jwt-token>
Request Body:
{
  "productId": "64a1b2c3d4e5f6789012345",
  "quantity": 2
}
Response:
{
  "message": "Product added to cart",
  "cartItem": {
    "_id": "64a1b2c3d4e5f6789012346",
    "userId": "64a1b2c3d4e5f6789012347",
    "productId": "64a1b2c3d4e5f6789012345",
    "quantity": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
Update Cart Item
Endpoint: PUT /cart/:id
Description: Updates the quantity of a cart item
Headers: Authorization: Bearer <jwt-token>
Parameters: id (string) - Product ID
Request Body:
{
  "quantity": 5
}
Response:
{
  "message": "Cart updated successfully",
  "cartItem": {
    "_id": "64a1b2c3d4e5f6789012346",
    "userId": "64a1b2c3d4e5f6789012347",
    "productId": "64a1b2c3d4e5f6789012345",
    "quantity": 5,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
Delete Cart Item
Endpoint: DELETE /cart/:id
Description: Removes a product from the user's cart
Headers: Authorization: Bearer <jwt-token>
Parameters: id (string) - Product ID
Response:
{
  "message": "Cart item deleted successfully"
}