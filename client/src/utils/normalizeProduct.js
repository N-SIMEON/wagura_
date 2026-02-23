export function normalizeCJProduct(product, cjDetails) {
    const safeParse = (v) => {
      if (!v) return [];
      try {
        return Array.isArray(v) ? v : JSON.parse(v);
      } catch {
        return [];
      }
    };
  
    const images =
      cjDetails?.productImageSet?.length > 0
        ? cjDetails.productImageSet
        : safeParse(cjDetails?.productImage);
  
    const variants = (cjDetails?.variants || []).map((v) => {
      const [color, size] = v.variantKey?.split("-") ?? ["", ""];
  
      return {
        id: v.vid,
        key: v.variantKey,
        sku: v.variantSku,
        image: v.variantImage,
        color,
        size,
        stock: v.inventoryNum ?? 0,
        price: v.variantSellPrice,
        weight: v.variantWeight,
      };
    });
  
    return {
      id: product?._id,
      supplierProductId: product?.supplierProductId,
      title: product?.title || cjDetails?.productNameEn,
      descriptionHtml: cjDetails?.description || "",
      images,
      variants,
      brand: product?.brand,
      totalStock: product?.totalStock,
      salePrice: product?.salePrice,
      price: product?.price,
      category: product?.category,
    };
  }
  