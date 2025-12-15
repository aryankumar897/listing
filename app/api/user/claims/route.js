import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Cliam from "@/model/claim";


export async function POST(req) {
  await dbConnect();

  const body = await req.json();

  const { name, listing_id, email, claim } = body;

  try {
    const userclaim = await Cliam.create({
      name,
      listing_id,
      email,
      claim,
    });

    console.log("claim ", userclaim);

    return NextResponse.json(userclaim);
  } catch (error) {

    console.log("ewrror" , error)
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
