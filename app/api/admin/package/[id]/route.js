import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Package from "@/model/package";

export async function PUT(req, context) {
  await dbConnect();

  const body = await req.json();

  try {
    const { _id, ...updateBody } = body;

    const updatedPackage = await Package.findByIdAndUpdate(
      context.params.id,
      updateBody,
      {
        new: true,
      }
    );

    return NextResponse.json(updatedPackage);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function DELETE(req, context) {
  await dbConnect();
  const {id} = await context.params
  try {
    const deletedPackage = await Package.findByIdAndDelete(id);

    return NextResponse.json(deletedPackage);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function GET(req, context) {
  await dbConnect();


   const {id}=await context.params
  try {
    const pkg = await Package.findById(id);

    if (!pkg) {
      return NextResponse.json({ err: "package not  found " }, { status: 404 });
    }

    return NextResponse.json(pkg);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
