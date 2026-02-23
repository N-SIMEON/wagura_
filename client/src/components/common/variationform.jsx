import React from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import ProductImageUpload from "../admin-view/image-upload";

export function VariationForm({ variations, setFormData }) {
  // create a new variation with a stable id and image array
  function addVariation() {
    setFormData((prev) => ({
      ...prev,
      variations: [
        ...prev.variations,
        {
          id: `v_${Date.now()}_${Math.random().toString(36).slice(2)}`,
          size: "",
          price: 0,
          stock: 0,
          image: [],
        },
      ],
    }));
  }

  function updateVariation(index, field, value) {
    setFormData((prev) => {
      const updated = prev.variations.map((variation, i) =>
        i === index ? { ...variation, [field]: value } : variation
      );
      return { ...prev, variations: updated };
    });
  }

  function removeVariation(index) {
    setFormData((prev) => ({
      ...prev,
      variations: prev.variations.filter((_, i) => i !== index),
    }));
  }

  // Handle image payload object from ProductImageUpload:
  // { type: 'append'|'set', urls: string[] }
  const handleVariationImagesUpload = (index, payload) => {
    setFormData((prev) => {
      const updated = prev.variations.map((v, i) => {
        if (i !== index) return v;
        const prevImgs = Array.isArray(v.image) ? v.image : [];
        if (payload.type === "append") {
          return { ...v, image: [...prevImgs, ...payload.urls] };
        } else if (payload.type === "set") {
          return { ...v, image: payload.urls };
        }
        return v;
      });
      return { ...prev, variations: updated };
    });
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-2">Product Variations</h3>

      {variations.map((variation, index) => (
        <div key={variation.id || index} className="p-3 border rounded mb-3">
          <Input
            value={variation.size}
            onChange={(e) => updateVariation(index, "size", e.target.value)}
            placeholder="Size"
          />
          <Input
            type="number"
            value={variation.price}
            onChange={(e) => updateVariation(index, "price", Number(e.target.value))}
            placeholder="Price"
          />
          <Input
            type="number"
            value={variation.stock}
            onChange={(e) => updateVariation(index, "stock", Number(e.target.value))}
            placeholder="Stock"
          />

          <ProductImageUpload
            uploadedImageUrl={Array.isArray(variation.image) ? variation.image : []}
            onUpload={(payload) => handleVariationImagesUpload(index, payload)}
            isCustomStyling={true}
          />

          <Button type="button" onClick={() => removeVariation(index)} className="mt-2">
            Remove Variation
          </Button>
        </div>
      ))}

      <Button type="button" onClick={addVariation}>
        + Add Variation
      </Button>
    </div>
  );
}
