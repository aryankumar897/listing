import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Listing from "@/model/listings";

export async function PUT(req, { params }) {
  await dbConnect();

  const { id } = params;
  try {
    const body = await req.json();

    const { is_approved } = body;

    if (
      typeof is_approved !== "boolean" &&
      is_approved !== 0 &&
      is_approved !== 1
    ) {
      return NextResponse.json(
        {
          success: false,

          message: "invalid payload",
        },
        { status: 400 }
      );
    }

    const approvedValue =
      is_approved === 1 ? true : is_approved === 0 ? false : is_approved;
    const updatedListing = await Listing.findByIdAndUpdate(
      id,
      {
        is_approved: approvedValue,
      },

      { new: true }
    );

    if (!updatedListing) {
      return NextResponse.json({
        success: false,

        message: "Listing not  found",
      });
    }
    return NextResponse.json({
      success: true,

      data: updatedListing,
    });
  } catch (error) {
    console.log("  error  getting listings", error);
    return NextResponse.json({ err: error.message });
  }
}
