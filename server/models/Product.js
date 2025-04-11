/** @format */

const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    image: String,
    title: String,
    description: String,
    category: String,
    brand: String,
    price: Number,
    salePrice: Number,
    totalStock: Number,
    averageReview: Number,
    rating: Number, // Nouveau champ pour la note globale
    details: String, // Nouveau champ pour des infos supplémenta
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
