import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import ListingImageGallery from "@/model/listingimagegallery";

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);

  const listing_id = searchParams.get("listing_id");

  try {
    const gallery = await ListingImageGallery.find({ listing_id }).sort({
      createdAt: -1,
    });

    return NextResponse.json(gallery);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  await dbConnect();

  const body = await req.json();

  console.log(" body************", body);

  try {
    const newImage = await ListingImageGallery.create(body);

    return NextResponse.json(newImage);
  } catch (error) {


     console.log("error" , error)
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
