import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Listing from "@/model/listings";

export async function GET(req, context) {
  await dbConnect();

  const { slug } = await context.params;

  try {
    if (!slug) {
      return NextResponse.json(
        {
          error: "Missing category slug",
        },
        { status: 400 }
      );
    }

    const listing = await Listing.findOne({
      slug: slug.trim(),
    })
      .populate("user_id")
      .populate("category_id")
      .populate("location_id")

      .lean();
    if (!listing) {
      return NextResponse.json(
        {
          error: "listing not found",
        },
        { status: 404 }
      );
    }

    console.log("listings", listing);

    return NextResponse.json(listing);
  } catch (error) {
    console.log("errorerror", error);
    return NextResponse.json(
      { error: error.message },
      {
        status: 500,
      }
    );
  }
}
