import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Category from "@/model/category";

import slugify from "slugify";

export async function GET() {
  await dbConnect();

  try {
    const categories = await Category.find({}).sort({ createdAt: -1 });
 
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  await dbConnect();

  const body = await req.json();

  const {
    name,
    status = true,
    show_at_home = false,
    image_icon,
    background_image,
  } = body;

  console.log("body", body);

  try {
    const category = await Category.create({
      name,
      slug: slugify(name, { lower: true }),
      status,
      show_at_home,
      image_icon,
      background_image,
    });

    console.log(" created category", category);

    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
