import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import ListingVideoGallery from "@/model/listingvideo";

export async function DELETE(req, { params }) {
  await dbConnect();

  const { id } = await params;
    console.log(" video   id"   , id)
  try {
    await ListingVideoGallery.findByIdAndDelete(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
