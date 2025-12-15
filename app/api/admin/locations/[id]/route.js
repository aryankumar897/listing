import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Locations from "@/model/locations";


// ========================= UPDATE LOCATION =========================
export async function PUT(req, context) {
  await dbConnect();

  const body = await req.json();

  try {
    const { _id, ...updateBody } = body;

    const updatedLocation = await Locations.findByIdAndUpdate(
      context.params.id,
      updateBody,
      { new: true }
    );

    return NextResponse.json(updatedLocation);
  } catch (err) {

     console.log("error" , err)
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}



export async function DELETE(req, context) {
  await dbConnect();

  try {
    const deletedLocation = await Locations.findByIdAndDelete(
      context.params.id
    );
 console.log(" success  context.params.id  dele", deletedLocation  )
    return NextResponse.json(deletedLocation);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function GET(req, context) {
  await dbConnect();
  const {id}=await context.params
  try {
    const location = await Locations.findById(id);

    if (!location) {
      return NextResponse.json({ err: "Location not  found" }, { status: 404 });
    }

    return NextResponse.json(location);
  } catch (error) {
     console.log("error" ,  error)
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
