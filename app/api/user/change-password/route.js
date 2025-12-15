import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import User from "@/model/user";

import bcrypt from "bcrypt";

import { getToken } from "next-auth/jwt";

export async function POST(req) {
  await dbConnect();

  try {
    const token = await getToken({ req });

    if (!token) {
      return NextResponse.json(
        {
          error: "not token found user not authenticated",
        },
        { status: 401 }
      );
    }

    const { oldPassword, newPassword } = await req.json();

    if (!oldPassword || !newPassword) {
      return NextResponse.json(
        { error: "all field are  required" },
        { status: 400 }
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        { error: "new password must be at lest 8 charteer" },
        { status: 400 }
      );
    }

  //  const user = await User.findById(token?.user._id);

   const user = await User.findById(token?.user?._id).select("+password");


 console.log("user" , user)

    if (!user) {
      return NextResponse.json({ error: "user not found" }, { status: 404 });
    }




    const isMatch = await bcrypt.compare(oldPassword, user?.password);

    if (!isMatch) {
      return NextResponse.json(
        {
          error: "current password is  incorrect",
        },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;

    await user.save();

    return NextResponse.json(
      { message: "password changed successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.log("pasword  chnage error", error);

    return NextResponse.json(
      {
        error: "an error occured while changeing password",
      },
      { status: 500 }
    );
  }
}
