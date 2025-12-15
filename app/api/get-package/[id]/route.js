import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Package from "@/model/package";


export async function GET(req, context) {
  await dbConnect();

  const { id } = await context.params;

   console.log("id=====>" , id)


 
  try {
    const pkg = await Package.findById(id);

    if (!pkg) {
      return NextResponse.json({ err: "package not  found " }, { status: 404 });
    }

    return NextResponse.json(pkg);
  } catch (error) {
    console.log("errror getting   packages", error);
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
