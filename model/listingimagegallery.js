import mongoose from "mongoose";

import Listing from "@/model/listings";

const listingImageGallerySchema = new mongoose.Schema(
  {
    listing_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listing",
    },

    image: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.ListingImageGallery ||
  mongoose.model("ListingImageGallery", listingImageGallerySchema);
