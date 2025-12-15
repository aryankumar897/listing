import mongoose from "mongoose";

import Listing from "./listings";

const listingVideoGallerySchema = new mongoose.Schema(
  {
    listing_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listing",
    },
    video: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.ListingVideoGallery ||
  mongoose.model("ListingVideoGallery", listingVideoGallerySchema);
