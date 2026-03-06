const mongoose = require("mongoose");

const VariantSchema = new mongoose.Schema({
  sku: String,
  color: String,
  price: Number,
  stock: Number
});

const ReviewSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  rating: Number,
  comment: String
});

const ProductSchema = new mongoose.Schema({
  name: String,
  category: String,
  variants: [VariantSchema],
  reviews: [ReviewSchema],
  avgRating: Number
});

module.exports = mongoose.model("Product", ProductSchema);
ProductSchema.index({ category: 1 });
ProductSchema.index({ "variants.sku": 1 });