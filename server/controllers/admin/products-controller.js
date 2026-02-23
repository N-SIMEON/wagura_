const { imageUploadUtil } = require("../../helpers/cloudinary");
const Product = require("../../models/Product");

/**
 * Upload product image to Cloudinary
 */
const handleImageUpload = async (req, res) => {
  try {
    const b64 = Buffer.from(req.file.buffer).toString("base64");
    const url = "data:" + req.file.mimetype + ";base64," + b64;
    const result = await imageUploadUtil(url);

    res.json({ success: true, result });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Image upload failed" });
  }
};

/**
 * Add a new product (owner = logged-in user)
 */
const addProduct = async (req, res) => {
  try {
    const owner = req.user.id; // from authMiddleware

    const {
      image,
      title,
      description,
      category,
      brand,
      variations,
      price,
      salePrice,
      totalStock,
      averageReview,
    } = req.body;

    const newProduct = new Product({
      owner,
      image,
      title,
      description,
      category,
      brand,
      variations,
      price,
      salePrice,
      totalStock,
      averageReview,
    });

    await newProduct.save();
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "A product with this title already exists for your account.",
      });
    }
    res.status(500).json({ success: false, message: "Error creating product" });
  }
};

/**
 * Fetch all products for the logged-in owner
 */
const fetchAllProducts = async (req, res) => {
  try {
    const owner = req.user.id;
    const listOfProducts = await Product.find({ owner }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: listOfProducts });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching products" });
  }
};

/**
 * Edit product (only if owned by current user)
 */
const editProduct = async (req, res) => {
  try {
    const owner = req.user.id;
    const { id } = req.params;

    const product = await Product.findOne({ _id: id, owner });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found or you don’t have permission to edit it",
      });
    }

    const updates = [
      "title",
      "description",
      "category",
      "brand",
      "variations",
      "price",
      "salePrice",
      "totalStock",
      "image",
      "averageReview",
    ];

    updates.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    await product.save();
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error updating product" });
  }
};

/**
 * Delete product (only if owned by current user)
 */
const deleteProduct = async (req, res) => {
  try {
    const owner = req.user.id;
    const { id } = req.params;

    const product = await Product.findOneAndDelete({ _id: id, owner });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found or unauthorized",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error deleting product" });
  }
};

module.exports = {
  handleImageUpload,
  addProduct,
  fetchAllProducts,
  editProduct,
  deleteProduct,
};
