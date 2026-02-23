import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, useLocation } from "react-router-dom";

import { fetchAllFilteredProducts, fetchProductDetails } from "@/store/shop/products-slice";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { addReview, getReviews } from "@/store/shop/review-slice";

import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { Helmet } from "react-helmet-async";
import StarRatingComponent from "../common/star-rating";

import { normalizeCJProduct } from "@/utils/normalizeProduct";
import { handleContactSupplier } from "@/utils/contactS";
import { stats } from "@/utils/currency";
import { Skeleton } from "../ui/skeleton";
import { useTranslation } from "react-i18next";
import { fetchAllProducts } from "@/store/admin/products-slice";

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { t } = useTranslation();

  const { productDetails,productList, isLoading } = useSelector(
    (s) => s.shopProducts
  );
  const { reviews } = useSelector((s) => s.shopReview);
  const { user, isAuthenticated } = useSelector((s) => s.auth);

  const [data, setData] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const [reviewMsg, setReviewMsg] = useState("");
  const [rating, setRating] = useState(0);

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductDetails(productId));
      dispatch(fetchAllFilteredProducts({filterParams: {},sortParams: "price-lowtohigh",}))
    }
  }, [productId]);

  useEffect(() => {
    if (!productDetails?.product) return;

    const normalized = normalizeCJProduct(
      productDetails.product,
      productDetails.cjDetails
    );

    setData(normalized);

    if (normalized.variants?.length > 0) {
      setSelectedVariant(normalized.variants[0]);
      setSelectedImage(normalized.variants[0].image);
    } else {
      setSelectedImage(normalized.images?.[0]);
    }
  }, [productDetails]);
  const relatedProducts = useMemo(() => {
    if (!productList || !data) return [];
  
    // Normalize keywords for comparison
    const normalizeText = (text) =>
      text?.toLowerCase().replace(/[^a-z0-9\s]/g, "") || "";
  
    const currentKeywords = new Set(
      normalizeText(data.category + " " + data.title).split(" ")
    );
  
    return productList
      .filter((p) => p._id !== data.id) // exclude current product
      .map((p) => {
        const pKeywords = new Set(
          normalizeText(p.category + " " + p.title).split(" ")
        );
  
        // Count number of matching keywords
        const matches = [...pKeywords].filter((k) => currentKeywords.has(k));
        return { ...p, matchScore: matches.length };
      })
      .filter((p) => p.matchScore > 0) // at least one keyword match
      .sort((a, b) => b.matchScore - a.matchScore) // highest match first
      .slice(0, 4); // take top 4
  }, [productList, data]);
  ;

  console.log("relatedProducts",data);

  const cleanDescription = useMemo(() => {
    if(!data?.descriptionHtml) return "";
    return data?.descriptionHtml.replace(/<img[^>]*>/g,"")
  },[data])
  const uniqueImages = useMemo(() => {
    if (!data?.variants) return [];
  
    const seen = new Set();
    return data.variants.filter(v => {
      if (seen.has(v.image)) return false;
      seen.add(v.image);
      return true;
    });
  }, [data]);
  const colors = useMemo(() => {
    return [...new Set(data?.variants?.map((v) => v.color))];
  }, [data]);

  const sizes = useMemo(() => {
    return [...new Set(data?.variants?.map(v => v.size?.trim())?.filter(Boolean))];
  }, [data]);

  const filteredVariants = useMemo(() => {
    if (!selectedVariant) return data?.variants;
    return data?.variants;
  }, [data, selectedVariant]);

  const handleVariantSelect = (newColor, newSize) => {
    const currentColor = selectedVariant?.color;
    const currentSize = selectedVariant?.size;
  
    const colorToUse = (newColor ?? currentColor)?.trim().toLowerCase();
    const sizeToUse  = (newSize ?? currentSize)?.trim().toLowerCase();
  
    const found = data.variants.find(v =>
      v.color?.trim().toLowerCase() === colorToUse &&
      v.size?.trim().toLowerCase() === sizeToUse
    );
  
    if (found) {
      const colorChanged = newColor !== null;
      setSelectedVariant(found);
  
      if (colorChanged) {
        setSelectedImage(found.image); // ONLY update image when color changes
      }
    }
  };
  
  
  
  const handleImageSelect = (img) => {
    setSelectedImage(img);
  
    // try to find which variant uses this image
    const variant = data.variants.find(v => v.image === img);
  
    if (variant) {
      setSelectedVariant(variant);
    }
  };
  

  const handleAddToCart = () => {
    if (!selectedVariant) {
      return toast({ title: "Select color & size first!" });
    }
    if (!isAuthenticated) {
      navigate("/auth/login", { state: { from: location.pathname } });
      return;
    }

    dispatch(
      addToCart({
        userId: user.id,
        productId,
        variantId: selectedVariant.id,
        quantity: 1,
      })
    ).then((res) => {
      if (res?.payload?.success) {
        dispatch(fetchCartItems(user.id));
        toast({ title: t("added_to_cart") });
      }
    });
  };

  const handleSubmitReview = () => {
    dispatch(
      addReview({
        productId: data.id,
        userId: user.id,
        userName: user.userName,
        reviewMessage: reviewMsg,
        reviewValue: rating,
      })
    ).then(() => {
      dispatch(getReviews(data.id));
      setRating(0);
      setReviewMsg("");
    });
  };

  if (!data || isLoading) {
    return (
      <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        <Skeleton className="w-full aspect-square" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <Helmet>
        <title>{data.title}</title>
      </Helmet>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-6 rounded-xl shadow">

        {/* IMAGE GALLERY */}
        <div>
          <img
            src={selectedImage}
            className="w-full h-[400px] rounded-lg object-cover"
          />

          <div className="flex gap-3 mt-4 overflow-x-auto">
            {uniqueImages.map((v) => (
              <img
                key={v.id}
                src={v.image}
                onClick={() => handleImageSelect(v.image)}
                className={`w-20 h-20 object-cover rounded cursor-pointer border 
                  ${
                    selectedImage === v.image
                      ? "border-primary"
                      : "border-gray-200"
                  }`}
              />
            ))}
          </div>
          {data?.videos?.length > 0 && (
  <video
    controls
    className="w-full h-[350px] mt-4 rounded-lg bg-black"
  >
    <source src={data?.videos[0]} type="video/mp4" />
  </video>
)}

        </div>

        {/* RIGHT PRODUCT INFO */}
        <div className="flex flex-col gap-4">

          <h1 className="text-3xl font-extrabold">{data.title}</h1>

          <div className="text-2xl font-bold text-primary">
            {stats.currency} {selectedVariant?.price}
          </div>

          <Separator />

          {/* VARIANT COLOR */}
          {colors.length > 0 && (
            <div>
              <Label>Color</Label>
              <div className="flex gap-2 mt-2 flex-wrap">
                {colors.map((c) => (
                  <Button
                    key={c}
                    variant={selectedVariant?.color === c ? "default" : "outline"}
                    onClick={() => handleVariantSelect(c, null)}
                  >
                    {c}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* VARIANT SIZE */}
          {sizes.length > 0 && (
            <div>
              <Label>Size</Label>
              <div className="flex gap-2 mt-2 flex-wrap">
                {sizes.map((s) => (
                  <Button
                    key={s}
                    variant={selectedVariant?.size === s ? "default" : "outline"}
                    onClick={() => handleVariantSelect(null, s)}
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <Button className="mt-5" onClick={handleAddToCart}>
            {t("add_to_cart")}
          </Button>

          <Button
            variant="secondary"
            onClick={() => handleContactSupplier(data)}
          >
            {t("contact_supplier")}
          </Button>

          <Separator />

          {/* DESCRIPTION */}
          <div className="border rounded-xl p-6 bg-white shadow-sm mt-6">
  <h3 className="text-xl font-semibold mb-3">Product Description</h3>
  {data?.suggestPrice && (
  <div className="bg-orange-50 border border-orange-300 p-3 rounded-lg">
    <p className="text-sm text-orange-700 font-semibold">
      Estimated wholesale price
    </p>
    <p className="text-2xl font-bold text-orange-600">
      {data.suggestPrice}
    </p>
  </div>
)}

  <div
    className="prose max-w-full"
    dangerouslySetInnerHTML={{ __html: cleanDescription }}
  />
</div>
<div className="p-4 border rounded-xl flex items-center gap-4 bg-gray-50">
  <Avatar className="w-12 h-12">
    <AvatarFallback>SP</AvatarFallback>
  </Avatar>
  <div>
    <p className="font-bold text-lg">
      {data.supplierName || "CJ Supplier"}
    </p>
    <p className="text-sm text-gray-500">Verified Seller</p>
  </div>
  <Button
    variant="outline"
    className="ml-auto"
    onClick={() => handleContactSupplier(data)}
  >
    Contact Supplier
  </Button>
</div>
<div className="bg-gray-50 border rounded-xl p-4">
  <h3 className="font-semibold text-lg mb-2">Highlights</h3>
  <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
    <li>Fast shipping from CJ warehouse</li>
    <li>{data?.weight}g product weight</li>
    <li>{data?.material || "Premium material"}</li>
    <li>Secure payments guaranteed</li>
  </ul>
</div>
{selectedVariant?.inventory && (
  <div className="border rounded-xl p-4 bg-green-50">
    <p className="font-semibold text-green-700">Inventory Status</p>
    <p className="text-sm text-gray-700">
      Available: <span className="font-bold">{selectedVariant.inventory}</span>
    </p>
    <p className="text-xs text-gray-500">Ships from: China</p>
  </div>
)}
<div className="bg-blue-50 border border-blue-300 p-4 rounded-xl">
  <p className="font-semibold text-blue-700">Estimated Delivery</p>
  <p className="text-sm text-gray-700">5–12 business days</p>
</div>



        </div>
      </div>

    {/* OTHER RECOMMENDATIONS */}
<div className="mt-12">
  <h2 className="text-xl font-bold mb-4">
    Other recommendations for your business
  </h2>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
    {relatedProducts?.map((p) => (
      <div
        key={p._id}
        onClick={() => navigate(`/shop/product/${p._id}`)}
        className="cursor-pointer border rounded-lg bg-white p-3 hover:shadow-lg transition"
      >
        <img
          src={p?.image?.[0]}
          className="w-full h-36 object-cover rounded-md"
        />
        <p className="mt-2 font-semibold text-sm line-clamp-2">{p.title}</p>
        <p className="text-primary font-bold text-sm mt-1">
          {stats.currency} {p.minPrice}
        </p>
      </div>
    ))}
  </div>
</div>

      {/* REVIEWS */}
      <div className="mt-10">
        <h2 className="text-xl font-bold mb-4">Reviews</h2>

        {reviews?.map((r) => (
          <div key={r._id} className="flex gap-4 p-4 border rounded mb-3">
            <Avatar>
              <AvatarFallback>{r.userName[0]}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <strong>{r.userName}</strong>
                <StarRatingComponent rating={r.reviewValue} />
              </div>
              <p>{r.reviewMessage}</p>
            </div>
          </div>
        ))}

        {/* WRITE REVIEW */}
        {isAuthenticated && (
          <div className="mt-6">
            <Label>Write a Review</Label>
            <StarRatingComponent
              rating={rating}
              handleRatingChange={setRating}
            />
            <Input
              value={reviewMsg}
              onChange={(e) => setReviewMsg(e.target.value)}
              className="mt-2"
            />
            <Button className="mt-2" onClick={handleSubmitReview}>
              Submit Review
            </Button>
          </div>
        )}
      </div>
      
    </div>
  );
}
