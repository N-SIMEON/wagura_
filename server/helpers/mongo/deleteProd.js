const Product = require("../../models/Product");
const Order = require("../../models/Order");

const deleteCJProductsWithNoOrders = async (req, res) => {
  try {
    // 1️⃣ Get all productIds that appear in orders
    const orderedProductIds = await Order.aggregate([
      { $unwind: "$cartItems" },
      {
        $group: {
          _id: null,
          purchasedIds: { $addToSet: "$cartItems.productId" }
        }
      }
    ]);

    const purchasedIds = orderedProductIds?.[0]?.purchasedIds || [];

    // 2️⃣ Delete only CJ-imported products that have no orders
    const result = await Product.deleteMany({
      supplier: "CJ",
      supplierProductId: { $nin: purchasedIds }
    });

    return res.json({
      success: true,
      deletedCount: result.deletedCount,
      message: "CJ products with no orders deleted successfully."
    });

  } catch (err) {
    console.error("Delete CJ products error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message
    });
  }
};
module.exports = {deleteCJProductsWithNoOrders}