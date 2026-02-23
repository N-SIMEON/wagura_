import React, { useEffect, useRef, useState } from "react";
import { UploadCloudIcon } from "lucide-react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import axios from "axios";

function ProductImageUpload({
  onUpload,                  // now expects an object: { type: 'append'|'set', urls: string[] }
  uploadedImageUrl = [],     // array of URLs for this variation
  isCustomStyling = false,
}) {
  const inputRef = useRef(null);
  const uniqueIdRef = useRef(`image-upload-${Math.random().toString(36).slice(2)}`);
  const [pendingFiles, setPendingFiles] = useState([]);
  const [imageLoadingState, setImageLoadingState] = useState(false);

  function handleImageFileChange(e) {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length > 0) {
      setPendingFiles((prev) => [...prev, ...selectedFiles]);
      // clear input so user can re-select the same file later if needed
      e.target.value = "";
    }
  }

  function handleRemoveImage(index) {
    const newUrls = (uploadedImageUrl || []).filter((_, i) => i !== index);
    // Tell parent to replace this variation's image array
    if (onUpload) onUpload({ type: "set", urls: newUrls });
  }

  async function uploadImageToCloudinary(files) {
    setImageLoadingState(true);
    const uploadedUrls = [];
    try {
      for (const file of files) {
        const data = new FormData();
        data.append("my_file", file);
        const response = await axios.post(
          `${import.meta.env.VITE_BACKEND}/api/admin/products/upload-image`,
          data
        );
        if (response?.data?.success) {
          uploadedUrls.push(response.data.result.url);
        } else {
          console.error("Upload failure", response?.data);
        }
      }
      if (uploadedUrls.length > 0 && onUpload) {
        // Ask parent to append these URLs
        onUpload({ type: "append", urls: uploadedUrls });
      }
    } catch (err) {
      console.error("uploadImageToCloudinary error", err);
    } finally {
      setImageLoadingState(false);
      setPendingFiles([]);
    }
  }

  useEffect(() => {
    if (pendingFiles.length > 0) uploadImageToCloudinary(pendingFiles);
  }, [pendingFiles]);

  return (
    <div className={`w-full mt-4 ${isCustomStyling ? "" : "max-w-md mx-auto"}`}>
      <Label className="text-lg font-semibold mb-2 block">Upload Images</Label>
      <div className="border-2 border-dashed rounded-lg p-4 relative">
        {/* Unique ID per-instance fixes the "always target first input" bug */}
        <Input
          id={uniqueIdRef.current}
          type="file"
          className="hidden"
          ref={inputRef}
          multiple
          accept="image/*"
          onChange={handleImageFileChange}
        />

        {imageLoadingState ? (
          <div className="flex justify-center items-center h-[100px]">
            <div className="animate-ping rounded-full h-4 w-4 border-2 border-orange-500" />
          </div>
        ) : uploadedImageUrl?.length > 0 ? (
          <div className="grid grid-cols-3 gap-2 mt-3">
            {uploadedImageUrl.map((url, index) => (
              <div key={`${url}-${index}`} className="relative">
                <img src={url} alt={`Uploaded ${index}`} className="w-full h-32 object-cover rounded-md" />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-sm"
                >
                  ✕
                </button>
              </div>
            ))}

            <Label htmlFor={uniqueIdRef.current} className="flex flex-col items-center justify-center h-32 cursor-pointer">
              <UploadCloudIcon className="w-10 h-10 mb-2" />
              <span>Upload more</span>
            </Label>
          </div>
        ) : (
          <Label htmlFor={uniqueIdRef.current} className="flex flex-col items-center justify-center h-32 cursor-pointer">
            <UploadCloudIcon className="w-10 h-10 mb-2" />
            <span>Drag & drop or click</span>
          </Label>
        )}
      </div>
    </div>
  );
}

export default ProductImageUpload;
