import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Listing from "@/model/listings";

export async function GET() {
  await dbConnect();

  try {
    const listings = await Listing.find({
      is_featured: true,
      $or: [{ status: true }, { status: "true" }],
    })
      .populate("category_id", "name")
      .populate("location_id", "name");

    console.log("listings ===>", listings);

    return NextResponse.json(listings);
  } catch (error) {
    console.log("geeting featured lsitngs error", error);

    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
