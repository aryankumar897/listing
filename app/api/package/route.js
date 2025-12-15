import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Package from "@/model/package";

export async function GET() {
  await dbConnect();

  try {
    const packages = await Package.find({}).sort({ createdAt: -1 });

    return NextResponse.json(packages);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
