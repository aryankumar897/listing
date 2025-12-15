import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Locations from "@/model/locations";


export async function GET() {
  await dbConnect();

  try {
    const locations = await Locations.find({}).sort({ createdAt: -1 });

    return NextResponse.json(locations);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}



