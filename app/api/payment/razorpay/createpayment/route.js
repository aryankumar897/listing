import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import User from "@/model/user";

import { getServerSession } from "next-auth/next";

import { authOptions } from "@/utils/authOptions";

import Razorpay from "razorpay";

import Package from "@/model/package";

var razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(req) {
  await dbConnect();

  const body = await req.json();

  const { id } = body;

  try {
    const session = await getServerSession(authOptions);

    console.log("seesopn====>", session);

    if (!session?.user?._id) {
      return NextResponse.json({ err: "Not authoenticated" }, { status: 401 });
    }

    const user = await User.findOne({ _id: session?.user?._id });

    if (!user) {
      return NextResponse.json({ err: "user not  found" }, { status: 500 });
    }

    const pkg = await Package.findOne({ _id: id });

    if (!pkg) {
      return NextResponse.json({ err: "pkg not   found" }, { status: 404 });
    }

    const options = {
      amount: pkg.price * 100,
      currency: "INR",
      receipt: "listing_receipt",
      notes: {
        PackageId: pkg._id,
      },
    };



     const  order=await razorpay.orders.create(options)
 console.log("order==>"  ,order)

    return NextResponse.json(order);
  } catch (error) {
    console.log("error", error);
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
