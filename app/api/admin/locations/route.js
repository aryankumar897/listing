import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Locations from "@/model/locations";

import slugify from "slugify";

export async function GET() {
  await dbConnect();

  try {
    const locations = await Locations.find({}).sort({ createdAt: -1 });

    return NextResponse.json(locations);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}





export async function POST( req) {
  await dbConnect();

  const body = await req.json();

  console.log("locations  body", body);


  const { name, status = true, show_at_home = false } = body;

  try {
    const location = await Locations.create({
      name,
      status,
      show_at_home,
      slug: slugify(name, { lower: true }),
    });

    console.log("location  created", location);

    return NextResponse.json(location);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
