// components/dashboard/admin/product/gallery/ProductGallery.jsx
"use client";
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Grid,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Delete, AddPhotoAlternate } from "@mui/icons-material";
import ImageUpload from "./ImageUpload";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";

const ProductGallery = () => {
  const { id } = useParams();

  const router = useRouter();

  const [gallery, setGallery] = useState([]);

  const [loading, setLoading] = useState(true);

  const [uploading, setUploading] = useState(false);

  const [imageFile, setImageFile] = useState(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [imageToDelete, setImageToDelete] = useState(null);

  const [error, setError] = useState("");

  const fetchGallery = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `${process.env.API}/admin/listing-image?listing_id=${id}`
      );

      const data = await res.json();

      if (res.ok) {
        setGallery(data);
      } else {
        throw new Error(data.err || "Failed to fetch gallery");
      }
    } catch (error) {
      setError(error.mesaage || "unknown error");
      toast.error("failed  to  load  gallery");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, [id]);

  const handleImageUpload = async () => {
    if (!imageFile) {
      setError("please select a image");
    }

    try {
      setUploading(true);

      setError("");

      const formData = new FormData();

      formData.append("file", imageFile);

      formData.append("upload_preset", "ml_default");

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!uploadRes.ok) throw new Error("image upload failed");

      const { secure_url } = await uploadRes.json();

      const saveRes = await fetch(`${process.env.API}/admin/listing-image`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          listing_id: id,
         image: secure_url,
        }),
      });

      if (!saveRes.ok) {
        throw new Error("Failed to  save image");
      }
      fetchGallery();
      toast.success("image added  to gallery");

      setImageFile(null);
    } catch (error) {
      console.log("   image  upload failed ", error);
      setError(error.mesaage || "upload failed");

      toast.error("Failed to  upload video");
    } finally {
      setUploading(false);
      setImageFile(null);
    }
  };

  const handleDeleteImage = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `${process.env.API}/admin/listing-image/${imageToDelete}`,
        {
          method: "DELETE",
        }
      );

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));

        throw new Error("failed  to dlete");
      }

      toast.success("removed  from  gallery");

      setDeleteDialogOpen(false);
      setImageToDelete(null);

      fetchGallery();
    } catch (error) {
      setError(err.mesaage || "delete failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h5" 
        
         sx={{
            color: "white",
        
      
          }}
        
        >Listing Gallery</Typography>
        <Button
          variant="contained"
          sx={{
            color: "white",
            backgroundColor: "#ff9a00",
            "&:hover": { backgroundColor: "#ff9a00" },
          }}
          onClick={() => router.push(`/dashboard/admin/listing/edit/${id}`)}
        >
          Back to Listing
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ mb: 4 }}>
        <Typography variant="subtitle1" sx={{ mb: 2 , color:"white"}}>
          Add New Image
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <ImageUpload
            onFileSelect={setImageFile}
            accept="image/*"
            disabled={uploading}
          />
          <Button
            variant="contained"
            sx={{
              color: "white",
              backgroundColor: "#ff9a00",
              "&:hover": { backgroundColor: "#ff9a00" },
            }}
            onClick={handleImageUpload}
            disabled={!imageFile || uploading}
            startIcon={
              uploading ? <CircularProgress size={40} /> : <AddPhotoAlternate />
            }
          >
            {uploading ? "Uploading..." : "Upload"}
          </Button>
        </Box>
      </Box>

      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 4,
            color: "yellow",
          }}
        >
          <CircularProgress />
        </Box>
      ) : gallery.length === 0 ? (
        <Typography sx={{ color: "white" }}>
          No images in gallery yet
        </Typography>
      ) : (
        <Grid container spacing={2}>
          {gallery.map((item) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={item._id}>
              <Box
                sx={{
                  position: "relative",
                  borderRadius: 1,
                  overflow: "hidden",
                }}
              >
                <img
                  src={item.image}
                  alt={`Listing gallery ${item._id}`}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "4px",
                    borderColor: "rgba(236, 221, 9, 1)",
                  }}
                />
                <IconButton
                  onClick={() => {
                    setImageToDelete(item._id);
                    setDeleteDialogOpen(true);
                  }}
                  sx={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    backgroundColor: "rgba(0,0,0,0.5)",
                    color: "red",
                    "&:hover": {
                      backgroundColor: "rgba(0,0,0,0.7)",
                    },
                  }}
                >
                  <Delete />
                </IconButton>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this image?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleDeleteImage}
            variant="contained"
            sx={{
              color: "red",
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProductGallery;
