import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Calim from "@/model/claim";

export async function DELETE(req, context) {
  await dbConnect();

  try {
    const deletedCalim = await Calim.findByIdAndDelete(context.params.id);
    return NextResponse.json(deletedCalim);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
