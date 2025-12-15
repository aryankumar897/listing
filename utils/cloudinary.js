export const uploadImageToCloudinary = async (imageFile) => {
  const formData = new FormData();
  formData.append("file", imageFile);

  formData.append("upload_preset", "ml_default");

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error("image upload failed");
    }

    const data = await response.json();

     console.log("cloudinary upload response" , data)
    return data.secure_url;
  } catch (error) {
    console.log("cloudinary upload error", error.message);
    throw error;
  }
};

export  const handleImageChange = (event, setImageFile, setImagePreview) => {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.type.match("image.*")) {
    throw new Error("only image files are alloed");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("file size must be less then 5mb");
  }

  setImageFile(file);

  const reader = new FileReader();

  reader.onloadend = () => {
    setImagePreview(reader.result);
  };

  reader.readAsDataURL(file);
};
