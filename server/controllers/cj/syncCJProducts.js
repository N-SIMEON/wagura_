const axios = require("axios");
const Product = require("../../models/Product");
const getCJToken = require("../../helpers/getCJToken");

function extractMinPrice(priceString) {
  if (!priceString) return 0;
  return Number(priceString.split("--")[0].trim());
}

const syncCJProducts = async (req, res) => {
  try {
    const token = await getCJToken();

    // 1️⃣ Fetch products list
    const response = await axios.get(
      "https://developers.cjdropshipping.com/api2.0/v1/product/list",
      {
        headers: {
          "CJ-Access-Token": token,
          "Content-Type": "application/json",
        },
        params: {
          pageNum:1,
          pageSize: 10,
          isVideo: 1
        }
      }
    );
    console.log(response.data)
    const products = response.data.data.list || [];
    console.log(products)

    for (let p of products) {
      let totalStock = 0;

      // 2️⃣ If product has variants, fetch stock for all at once
      if (p.variants && p.variants.length) {
        const vidList = p.variants.map(v => v.vid).join(",");

        const stockResp = await axios.get(
          "https://developers.cjdropshipping.com/api2.0/v1/product/stock/queryByVid",
          {
            headers: { "CJ-Access-Token": token },
            params: { vid: vidList },
          }
        );

        const stockData = stockResp.data.data || [];

        // Map stock back to variants
        p.variants = p.variants.map(v => {
          const vidStock = stockData.find(s => s.vid === v.vid);
          const stockNum = vidStock?.totalInventoryNum || 0;
          totalStock += stockNum;

          return { ...v, totalStock: stockNum };
        });
      } else if (p.vid) {
        // 3️⃣ Single variant product
        const stockResp = await axios.get(
          "https://developers.cjdropshipping.com/api2.0/v1/product/stock/queryByVid",
          {
            headers: { "CJ-Access-Token": token },
            params: { vid: p.vid },
          }
        );

        const stockNum = stockResp.data.data?.[0]?.totalInventoryNum || 0;
        totalStock = stockNum;
      }

      // 4️⃣ Save product to DB
      await Product.findOneAndUpdate(
        { supplierProductId: p.pid },
        {
          supplier: "CJ",
          isImported: true,
          supplierProductId: p.pid,
          title: p.productNameEn || p.productName || "",
          description: p.productName || p.productNameEn || "",
          image: [p.productImage],
          category:  p.categoryNameEn ||
          p.categoryName ||
          (p.category && p.category.name)  || "",
          brand:  p.brand || "CJ Dropshipping",
          price: extractMinPrice(p.sellPrice),
          salePrice: extractMinPrice(p.sellPrice),
          totalStock,
          variations: p.variants || [],
          videos: Array.isArray(p.videoList)
          ? p.videoList.map(id => `https://cc-product-video.cjdropshipping.com/${id}.mp4`)
          : p.video
          ? [`https://cc-product-video.cjdropshipping.com/${p.video}.mp4`]
          : p.productVideo
          ? [`https://cc-product-video.cjdropshipping.com/${p.productVideo}.mp4`]
          : [],

        },
        { upsert: true, new: true }
      );
    }

    return res.json({
      success: true,
      message: "Products imported from CJ successfully!",
    });
  } catch (error) {
    console.log("CJ Sync Error:", error.message);
    return res.status(500).json({ success: false, error: error.message });
  }
};
async function getCJProductDetails(pid) { 
  try { 
    const token = await getCJToken(); 

    const response = await axios.get(
      "https://developers.cjdropshipping.com/api2.0/v2/product/query",
      {
        headers: { "CJ-Access-Token": token },
        params: {
          pid,
          features: "enable_video" // REQUIRED to get videos
        }
      }
    );

    const data = response.data.data;
    const videoIds =
    data.videoList ||
    (data.video ? [data.video] : []) ||
    (data.productVideo ? [data.productVideo] : []);
    console.log("Product details:", videoIds);

    // Correct field name is productVideo
    const videos = Array.isArray(data?.videos)
      ? data.videos.map(id => `https://cc-product-video.cjdropshipping.com/${id}.mp4`)
      : [];

    return { ...data, videos };

  } catch (e) { 
    console.log("CJ DETAILS ERROR:", e.message); 
    return null; 
  } 
}


module.exports = { syncCJProducts,getCJProductDetails };
// videos: data?.videoList || data?.videos || data?.video || []