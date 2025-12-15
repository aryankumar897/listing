"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Box, Typography } from "@mui/material";

import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import { red } from "@mui/material/colors";

const ImageUpload = ({
  onFileSelect,
  accept = "image/*",
  disabled = false,
}) => {
  const [preview, setPriview] = useState("");

  const handleFileChange = useCallback(
    (e) => {
      const file = e.target.files?.[0];

      if (!file) return;

      const reader = new FileReader();

      reader.onloadend = () => {
        setPriview(reader.result);

        onFileSelect(file);
      };

      reader.readAsDataURL(file);
    },
    [onFileSelect]
  );





 return (
    <Box>
      <input
        accept={accept}
        style={{
          display: "none",
        }}
        id="video-upload-input"
        type="file"
        onChange={handleFileChange}
        disabled={disabled}
      />

      <label htmlFor="video-upload-input">
        <Box
          sx={{
            width: 240,
            height: 150,
            border: "2px dashed #ccc",
            borderRadius: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
            backgroundColor: "#f5f5f5",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        >
          {preview ? (
            <img
              src={preview}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
             alt="preview"
            />
          ) : (
            <>
              <AddPhotoAlternateIcon
                sx={{
                  fontSize: 40,
                  color: "#999",
                }}
              />

              <Typography
                variant="caption"
                sx={{
                  mt: 1,
                  color: "#999",
                }}
              >
                Select image
              </Typography>
            </>
          )}
        </Box>
      </label>
    </Box>
  );

 
};
export default ImageUpload;
