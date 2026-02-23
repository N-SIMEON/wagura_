const Product = require("../../models/Product");
const {getCJProductDetails} = require("../cj/syncCJProducts") 

const getFilteredProducts = async (req, res) => {
  try {
    const { category = [], brand = [], sortBy = "price-lowtohigh" } = req.query;

    let filters = { brand: "CJ Dropshipping" };

    if (category.length) {
      const categoryArray = category.split(",").map((item) =>{
        return new RegExp(item,"i");
      })
      filters.category = { $in: categoryArray };
    }

    if (brand.length) {
      filters.brand = { $in: brand.split(",") };
    }
    
    let sort = {createdAt: -1 };

    switch (sortBy) {
      case "price-lowtohigh":
        sort.price = 1;

        break;
      case "price-hightolow":
        sort.price = -1;

        break;
      case "title-atoz":
        sort.title = 1;

        break;

      case "title-ztoa":
        sort.title = -1;

        break;

      default:
        sort.price = 1;
        break;
    }

    const products = await Product.find(filters).sort(sort);

    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured",
    });
  }
};

// const getProductDetails = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const product = await Product.findById(id);

//     if (!product)
//       return res.status(404).json({
//         success: false,
//         message: "Product not found!",
//       });

//     res.status(200).json({
//       success: true,
//       data: product,
//     });
//   } catch (e) {
//     console.log(error);
//     res.status(500).json({
//       success: false,
//       message: "Some error occured",
//     });
//   }
// };
const getProductDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found!",
      });
    }

    // If product is imported, get CJ full details
    let cjDetails = null;

    if (product.isImported && product.supplier === "CJ") {
      cjDetails = await getCJProductDetails(product.supplierProductId);
    }

    return res.status(200).json({
      success: true,
      data: {
        product,      // your local DB product
        cjDetails,    // full details from CJ API (variants, weight, etc)
      },
    });
  } catch (e) {
    console.log(e);
    return res.status(500).json({
      success: false,
      message: "Some error occurred",
    });
  }
};


module.exports = { getFilteredProducts, getProductDetails };
