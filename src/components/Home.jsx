import React, { useState } from "react";
import ImagePreview from "./ImagePreview";
import ImageUpload from "./ImageUpload";
import { enhancedImageAPI } from "../utils/enhancedImageAPI";

const Home = () => {
  const [uploadImage, setUploadImage] = useState(null);
  const [enhancedImage, setEnhancedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadImageHandler = async (file) => {
    setUploadImage(URL.createObjectURL(file));
    setLoading(true);
    try {
      const enhancedImage = await enhancedImageAPI(file);
      setEnhancedImage(enhancedImage);
      setLoading(false);
    } catch (error) {
      console.log(error);
      alert("Error while enhancing the Image.");
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start p-4 bg-gray-50">
      <ImageUpload uploadImageHandler={uploadImageHandler} />
      <ImagePreview
        loading={loading}
        uploaded={uploadImage}
        enhanced={enhancedImage?.image}
      />
    </div>
  );
};

export default Home;
