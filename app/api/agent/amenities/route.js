import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbConnect";

import Amenity from "@/model/amenities";



export async function GET() {
  await dbConnect();

  try {
    const amenities = await Amenity.find({}).sort({ createdAt: -1 });

    return NextResponse.json(amenities);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
