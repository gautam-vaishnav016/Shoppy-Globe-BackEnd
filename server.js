import dotenv from "dotenv";
import app from "./src/app.js";
import connectDB from "./src/config/dbconnect.js";

dotenv.config();

// Establish connection to MongoDB database using the configured connection string
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});