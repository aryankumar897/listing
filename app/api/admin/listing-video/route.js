import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import LisitngVideoGallery from "@/model/listingvideo";

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);

  const listing_id = searchParams.get("listing_id");

  try {
    const gallery = await LisitngVideoGallery.find({ listing_id }).sort({
      createdAt: -1,
    });

    return NextResponse.json(gallery);
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  await dbConnect();

  const body = await req.json();

  console.log("body", body);

  try {
    const newVideo = await LisitngVideoGallery.create(body);

    return NextResponse.json(newVideo);
  } catch (error) {
    console.log("error uploading  video", error);

    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
