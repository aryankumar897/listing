import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import User from "@/model/user";

import bcrypt from "bcrypt";

export async function POST(req) {
  await dbConnect();
  const body = await req.json();

  const { name, email, password } = body;

  console.log({ name, email, password });

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json({ err: "Eamil alredy in use" }, { status: 500 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await new User({
      name,
      email,
      password: hashedPassword,
    }).save();

    console.log("user saved", user);
    return NextResponse.json(
      { msg: "User registerd successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
