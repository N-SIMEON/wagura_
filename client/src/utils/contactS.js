import { stats } from "./currency";

export function handleContactSupplier(product) {
    const supplierPhone = "250789139439"; 
    // const supplierPhone = "250790169355"; 
   const message = `Hello, I am interested in this product:\n\n*${product?.title}*\nPrice: ${stats.currency} ${product?.salePrice > 0 ? product?.salePrice : product?.price}\n\n${window.location.href}\n\nCan you provide more details?`;

    // const message = `Hello, I am interested in this product:\n\n*${product?.title}*\nPrice: Frw ${product?.salePrice > 0 ? product?.salePrice : product?.price}\n\nProduct Image: ${product?.image}\n\nCan you provide more details?`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${supplierPhone}?text=${encodedMessage}`;
  
    window.open(whatsappUrl, "_blank");
  }
  