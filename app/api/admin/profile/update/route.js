import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import User from "@/model/user";

import { authOptions } from "@/utils/authOptions";

import { getServerSession } from "next-auth/next";

export async function PUT(req) {
  await dbConnect();

  const session = await getServerSession(authOptions);

  const body = await req.json();

  try {
    const { name, image } = body;

    if (!session?.user?._id) {
      return NextResponse.json({ err: "not authenticated" }, { status: 401 });
    }

    let updatedUser = await User.findByIdAndUpdate(
      session?.user?._id,

      {
        name,
        image,
      },
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json({ err: "user not   found" }, { status: 404 });
    }

    return NextResponse.json(
      { msg: "user updated successullly" },
      { status: 200 }
    );
  } catch (error) {
    console.log("error", error);

    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
