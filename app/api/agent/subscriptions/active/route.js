import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbConnect";
import User from "@/model/user";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/utils/authOptions";

import Subscription from "@/model/subscription";

export async function GET() {
  await dbConnect();

  const session = await getServerSession(authOptions);

  if (!session?.user?._id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const userId = session.user?._id;

    const subscriptions = await Subscription.find({
      user_id: userId,
      status: true,
    })
      .populate("package_id")
      .populate("user_id")
      .populate("order_id")
      .lean();

    if (!subscriptions || subscriptions.length === 0) {
      return NextResponse.json(
        { error: "no active  subscription   found" },
        { status: 404 }
      );
    }

    console.log("subscriptions===>", subscriptions);
    return NextResponse.json(subscriptions);
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
