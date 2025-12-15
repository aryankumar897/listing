import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Calim from "@/model/claim";

export async function GET(req) {
  await dbConnect();

  try {
    const claim = await Calim.find({}).populate("listing_id" ,"slug")

    return NextResponse.json(claim);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
