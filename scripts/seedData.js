const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Product = require("../models/Product");

const seedData = async () => {
  await connectDB();

  await Product.deleteMany();

  const product = new Product({
    name: "Premium Headphones",
    category: "Electronics",
    variants: [
      {
        sku: "HP-BL-001",
        color: "Black",
        price: 199.99,
        stock: 15
      },
      {
        sku: "HP-WH-001",
        color: "White",
        price: 209.99,
        stock: 8
      }
    ],
    reviews: [
      {
        userId: new mongoose.Types.ObjectId(),
        rating: 5,
        comment: "Excellent sound quality"
      }
    ],
    avgRating: 5
  });

  await product.save();

  console.log("Product inserted");
  process.exit();
};

seedData();