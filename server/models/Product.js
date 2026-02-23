const mongoose = require("mongoose");

const VariationSchema = new mongoose.Schema({
  image: [String],
  size: String,
  price: Number,
  salePrice: Number,
  stock: Number,
});


const ProductSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
      index: true,
    },
    image: [String],
    title: String,
    description: String,
    category: String,
    brand: String,
    price: Number,
    salePrice: Number,
    totalStock: Number,
    variations: [VariationSchema],
    averageReview: Number,
    videos: [String],
    supplier: {
      type: String,
      default: null, // "CJ" if imported
    },
    supplierProductId: {
      type: String,
      default: null,
    },
    isImported: {
      type: Boolean,
      default: false,
    }        
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
