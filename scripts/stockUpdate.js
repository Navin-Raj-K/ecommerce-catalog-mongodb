const connectDB = require("../config/db");
const Product = require("../models/Product");

const updateStock = async () => {
  await connectDB();

  await Product.updateOne(
    { "variants.sku": "HP-BL-001" },
    { $inc: { "variants.$.stock": -1 } }
  );

  console.log("Stock updated");

  process.exit();
};

updateStock();