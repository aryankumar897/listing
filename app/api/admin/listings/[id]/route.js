import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Listing from "@/model/listings";

export async function PUT(req, context) {
  await dbConnect();

  const body = await req.json();

  try {
    const { _id, ...updateBody } = body;

    const updatedListing = await Listing.findByIdAndUpdate(
      context.params.id,

      updateBody,
      {
        new: true,
      }
    )
      .populate("category_id", "name")
      .populate("location_id", "name");

    return NextResponse.json(updatedListing);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function DELETE(req, context) {
  await dbConnect();

  const { id } = await context.params;

  try {
    const deletedListing = await Listing.findByIdAndUpdate(id);

    return NextResponse.json(deletedListing);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function GET(req, context) {
  await dbConnect();

  try {
    const listing = await Listing.findById(context.params.id)
      .populate("category_id", "name")

      .populate("location_id", "name");

    if (!listing) {
      return NextResponse.json({ err: error.message }, { status: 404 });
    }

    return NextResponse.json(listing);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
