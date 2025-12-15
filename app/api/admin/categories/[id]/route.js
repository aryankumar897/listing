import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Category from "@/model/category";

export async function PUT(req, context) {
  await dbConnect();

  const body = await req.json();

  try {
    const { _id, ...updateBody } = body;

    const updatedCategory = await Category.findByIdAndUpdate(
      context.params.id,
      updateBody,
      {
        new: true,
      }
    );

    console.log("updatedCategory", updatedCategory);
    return NextResponse.json(updatedCategory);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function DELETE(req, context) {
  await dbConnect();

  try {
    const deletedCategory = await Category.findByIdAndDelete(context.params.id);

    return NextResponse.json(deletedCategory);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function GET(req, context) {
  await dbConnect();

  try {
    const category = await Category.findById(context.params.id);

    if (!category) {
      return NextResponse.json({ err: "category not  found" }, { status: 404 });
    }

    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
