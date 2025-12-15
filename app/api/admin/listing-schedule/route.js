import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import ListingSchedule from "@/model/listingschedule";

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);

  const listing_id = searchParams.get("listing_id");

  try {
    const schedule = await ListingSchedule.find({ listing_id }).populate(
      "listing_id",
      "title"
    );

    return NextResponse.json(schedule);
  } catch (error) {
    console.log("error fetching  schedule", error);

    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  await dbConnect();

  const body = await req.json();

  try {
    const newSchedule = await ListingSchedule.create(body);

    return NextResponse.json(newSchedule);
  } catch (error) {
    console.log("error creating schedule", error);

    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
