import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import ListingSchedule from "@/model/listingschedule";

export async function PUT(req, { params }) {
  await dbConnect();

  const { id } = params;

  const body = await req.json();

  try {
    const updated = await ListingSchedule.findByIdAndUpdate(id, body, {
      new: true,
    });

    if (!updated) {
      return NextResponse.json({ err: "schedule not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.log(" error  updatingschedule", error);

    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  await dbConnect();

  const { id } =  await params;

  try {
    const deleted = await ListingSchedule.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ err: "schedule not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "schedule delete" });
  } catch (error) {
    console.log("error deleting schedule", error);

    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
