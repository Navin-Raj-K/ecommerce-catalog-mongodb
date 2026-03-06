const connectDB = require("../config/db");
const Product = require("../models/Product");

const runAggregation = async () => {
  await connectDB();

  // Low stock products
  const lowStock = await Product.aggregate([
    { $unwind: "$variants" },
    { $match: { "variants.stock": { $lt: 10 } } },
    {
      $project: {
        name: 1,
        sku: "$variants.sku",
        stock: "$variants.stock"
      }
    }
  ]);

  console.log("Low Stock Products");
  console.log(lowStock);

  // Category ratings
  const categoryRatings = await Product.aggregate([
    {
      $group: {
        _id: "$category",
        avgCategoryRating: { $avg: "$avgRating" }
      }
    }
  ]);

  console.log("Category Ratings");
  console.log(categoryRatings);

  process.exit();
};

runAggregation();