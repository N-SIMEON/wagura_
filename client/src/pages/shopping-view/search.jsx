import ProductDetailsDialog from "@/components/shopping-view/product-details";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { fetchProductDetails } from "@/store/shop/products-slice";
import {
  getSearchResults,
  resetSearchResults,
} from "@/store/shop/search-slice";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { FaSearch, FaSpinner } from "react-icons/fa";

function SearchProducts() {
  const { t } = useTranslation();
  const [keyword, setKeyword] = useState("");
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { searchResults } = useSelector((state) => state.shopSearch);
  const { isLoading } = useSelector((state) => state.shopSearch);
  const { productDetails } = useSelector((state) => state.shopProducts);

  const { user } = useSelector((state) => state.auth);

  const { cartItems } = useSelector((state) => state.shopCart);
  const { toast } = useToast();
  // useEffect(() => {
  //   if (keyword && keyword.trim() !== "" && keyword.trim().length > 3) {
  //     setTimeout(() => {
  //       setSearchParams(new URLSearchParams(`?keyword=${keyword}`));
  //       dispatch(getSearchResults(keyword));
  //     }, 1000);
  //   } else {
  //     setSearchParams(new URLSearchParams(`?keyword=${keyword}`));
  //     dispatch(resetSearchResults());
  //   }
  // }, [keyword]);
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setSearchParams(new URLSearchParams(`?keyword=${keyword}`));

      if (keyword && keyword.trim().length >= 3) {
        dispatch(getSearchResults(keyword.trim()));
      } else {
        dispatch(getSearchResults("")); // this will trigger backend to return all products
      }
    }, 1000); // optional: debounce delay

    return () => clearTimeout(delayDebounce);
  }, [keyword]);

  function handleAddtoCart(getCurrentProductId, getTotalStock) {
    console.log(cartItems);
    let getCartItems = cartItems.items || [];

    if (getCartItems.length) {
      const indexOfCurrentItem = getCartItems.findIndex(
        (item) => item.productId === getCurrentProductId
      );
      if (indexOfCurrentItem > -1) {
        const getQuantity = getCartItems[indexOfCurrentItem].quantity;
        if (getQuantity + 1 > getTotalStock) {
          toast({
            title: `Only ${getQuantity} quantity can be added for this item`,
            variant: "destructive",
          });

          return;
        }
      }
    }

    dispatch(
      addToCart({
        userId: user?.id,
        productId: getCurrentProductId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast({
          title: t("added_to_cart"),
        });
      }
    });
  }

  function handleGetProductDetails(getCurrentProductId) {
    console.log(getCurrentProductId);
    dispatch(fetchProductDetails(getCurrentProductId));
  }

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  return (
    <div className="container mx-auto md:px-6 px-4 py-8">
      <div className="flex justify-end mb-8">
        <div className="relative w-full md:w-[300px]">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="pl-10 pr-8 py-4 w-full border border-gray-400 rounded-xl bg-white text-base shadow-sm focus:outline-none focus:ring-0 focus:border-gray-600"
            placeholder={t("search_products_placeholder")}
          />
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          {isLoading && (
            <FaSpinner className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 animate-spin text-lg" />
          )}
        </div>
      </div>
      {!searchResults.length && !isLoading ? (
        <h1 className="text-5xl font-extrabold">{t("no_result_found")}</h1>
      ) : null}
      {isLoading ? (
        <div className="flex justify-center items-center py-10">
          <div className="flex items-center gap-3">
            <div className="animate-spin h-6 w-6 border-4 border-orange-500 border-t-transparent rounded-full"></div>
            <span className="text-gray-600 italic dark:text-gray-300 font-medium">
              {t("searching")}
            </span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {searchResults.map((item) => (
            <ShoppingProductTile
              handleAddtoCart={handleAddtoCart}
              product={item}
              handleGetProductDetails={handleGetProductDetails}
            />
          ))}
        </div>
      )}
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
}

export default SearchProducts;
