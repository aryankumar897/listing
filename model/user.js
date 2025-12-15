import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minLength: 3,
      maxLength: 20,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    image: {
      type: String,
      default: "https://placehold.co/600x400",
    },

    password: {
      type: String,
    },

    role: {
      type: String,
      enum: ["user", "admin", "agent"],
      default: "user",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);


//npm install @emotion/react@^11.14.0 @emotion/styled@^11.14.0 @mui/icons-material@^6.3.1 @mui/material@^6.3.1
