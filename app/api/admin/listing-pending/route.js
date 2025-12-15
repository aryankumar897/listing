import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Listing from "@/model/listings";


export async function GET() {
  await dbConnect();

  try {
    const listings = await Listing.find({  is_approved:false})
      .populate("category_id", "name")
      .populate("location_id", "name")
      .sort({ createdAt: -1 });

    console.log("listing getting", listings);

    return NextResponse.json(listings);
  } catch (error) {
    console.log("  error  getting listings", error);
    return NextResponse.json({ err: error.message });
  }
}
