import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercae: true,
      trim: true,
    },

    image_icon: {
      type: String,
      default: null,
    },

    background_image: {
      type: String,
      default: true,
    },

    show_at_home: {
      type: Boolean,

      default: false,
    },

    status: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);
export default mongoose.models.Category ||
  mongoose.model("Category", categorySchema);
