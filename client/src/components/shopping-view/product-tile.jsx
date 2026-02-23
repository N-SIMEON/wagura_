import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { brandOptionsMap, categoryOptionsMap } from "@/config";
import { Badge } from "../ui/badge";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { handleContactSupplier } from "@/utils/contactS";
import { stats } from "@/utils/currency";

function ShoppingProductTile({
  product,
  handleGetProductDetails,
  handleAddtoCart,
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <Card className="w-full max-w-sm mx-auto cursor-pointer">
      <div onClick={() => navigate(`/shop/product/${product?._id}`)}>
        <div className="relative">
          <img
            src={product?.image[0]||product?.variations[0]?.image[0]}
            alt={product?.title}
            className="w-full h-[300px] object-cover rounded-t-lg"
          />
          { 
          // product?.totalStock < 10 ? (
          //   <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
          //     {`Only ${product?.totalStock} items left`}
          //   </Badge>
          // ) : 
          product?.salePrice > 0 ? (
            <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
              Sale
            </Badge>
          ) : null}
        </div>
        <CardContent className="p-4">
          <h2 className="text-xl font-bold mb-2">{product?.title}</h2>
          <div className="flex justify-between items-center mb-2">
            <span className="text-[16px] text-muted-foreground">
              {categoryOptionsMap(t)[product?.category]}
            </span>
            <span className="text-[16px] text-muted-foreground">
              {brandOptionsMap(t)[product?.brand]}
            </span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span
              className={`${
                product?.salePrice > 0 ? "line-through" : ""
              } text-lg font-semibold text-primary`}
            >
              {stats.currency} {product?.price}
            </span>
            {product?.salePrice > 0 ? (
              <span className="text-lg font-semibold text-primary">
                {stats.currency} {product?.salePrice}
              </span>
            ) : null}
          </div>
        </CardContent>
      </div>
      <CardFooter>
      {!isAuthenticated ? (
              <Button
                className="w-full"
                onClick={() => navigate(`/shop/product/${product?._id}`)}
                // onClick={() =>
                //   handleContactSupplier(product)
                // }
              >
                {t("more_details")}
              </Button>
            ) :(
              <Button
                className="w-full" 
                onClick={() => navigate(`/shop/product/${product?._id}`)}
                
                // onClick={() =>
                //   handleAddtoCart(
                //     product?._id,
                //     product?.totalStock
                //   )
                // }
              >
                {t("more_details")}
              </Button>
            )}
      </CardFooter>
    </Card>
  );
}

export default ShoppingProductTile;
