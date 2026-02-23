const express = require("express");

const {
  handleImageUpload,
  addProduct,
  editProduct,
  fetchAllProducts,
  deleteProduct,
} = require("../../controllers/admin/products-controller");
const { authMiddleware } = require("../../controllers/auth/auth-controller")
const {syncCJProducts} = require("../../controllers/cj/syncCJProducts");

const { upload } = require("../../helpers/cloudinary");
const { deleteCJProductsWithNoOrders } = require("../../helpers/mongo/deleteProd");

const router = express.Router();

router.post("/upload-image",authMiddleware, upload.single("my_file"), handleImageUpload);
router.post("/add",authMiddleware, addProduct);
router.put("/edit/:id",authMiddleware, editProduct);
router.delete("/delete/:id",authMiddleware, deleteProduct);
router.delete("/norder", deleteCJProductsWithNoOrders);
router.get("/get",authMiddleware, fetchAllProducts);
router.get("/sync-cj", authMiddleware, syncCJProducts);

module.exports = router;
