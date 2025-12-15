import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Review from "@/model/review";

export async function GET(req, context) {
  await dbConnect();

  const { id } = await context?.params;

  try {
    const listingReview = await Review.find({
      listing_id: id,
      is_approved: true,
    }).populate("user_id");


 console.log(" listingReview*************************** " ,  listingReview )

    return NextResponse.json(listingReview);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
