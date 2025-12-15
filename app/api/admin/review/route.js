import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Review from "@/model/review";

export async function GET(req, context) {
  await dbConnect();

  try {
    const listingReview = await Review.find({})
      .populate("user_id")
      .populate("listing_id");

    return NextResponse.json(listingReview);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
