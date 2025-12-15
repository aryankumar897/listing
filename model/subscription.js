import mongoose from "mongoose";

import User from "./user";

import Package from "./package";

import Order from "./order";

const SubscriptionSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    package_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Package",
      required: true,
    },

    order_id: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "Order",
      required: true,
    },

    purchase_date: {
      type: Date,
      default: Date.now,
    },

    expire_date: {
      type: Date,
      default: null,
    },

    status: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Subscription ||
  mongoose.model("Subscription", SubscriptionSchema);
