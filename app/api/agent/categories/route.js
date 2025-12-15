import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Category from "@/model/category";


export async function GET() {
  await dbConnect();

  try {
    const categories = await Category.find({}).sort({ createdAt: -1 });
 
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

