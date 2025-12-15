import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Amenity from "@/model/amenities";

export async function PUT(req, context) {
  await dbConnect();

  const body = await req.json();

  try {
    const { _id, ...updateBody } = body;

    const updatedAmenity = await Amenity.findByIdAndUpdate(
      context.params.id,
      updateBody,
      {
        new: true,
      }
    );

    return NextResponse.json(updatedAmenity);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function DELETE(req, context) {
  await dbConnect();

  const { id } = await context.params;
  try {
    const deletedAmenity = await Amenity.findByIdAndDelete(id);

    return NextResponse.json(deletedAmenity);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function GET(req, context) {
  await dbConnect();

  const { id } = await context.params;

  try {
    const amenity = await Amenity.findById(id);

    if (!amenity) {
      return NextResponse.json({ err: "amenity not found" }, { status: 404 });
    }

    return NextResponse.json(amenity);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
