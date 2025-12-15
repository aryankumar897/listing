import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";


import { getServerSession } from "next-auth/next";
import { authOptions } from "@/utils/authOptions";

import Order from "@/model/order";

export async function GET() {
  await dbConnect();

  const session = await getServerSession(authOptions);

  if (!session?.user?._id) {
    return NextResponse.json({ err: "Not authoenticated" }, { status: 401 });
  }

  try {
    const userId = session.user?._id;

    const orders = await Order.find({ user_id: userId })

      .populate("package_id")
      .populate("user_id")
      .lean();

    if (!orders || orders.length === 0) {
      return NextResponse.json({ err: "no orders founds" }, { status: 404 });
    }

 console.log("orders==>" , orders)

    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
