import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import User from "@/model/user";

import { getServerSession } from "next-auth/next";

import { authOptions } from "@/utils/authOptions";

import Stripe from "stripe";

const stripeInstance = new Stripe(
  "sk_test_51K5nvYSGgs9C5RdZpIIhINkUXAcMb46wbwGbJiGGWlt2VXjXhjP6wQerucW9lc3AUDCoMZ3ArV3zLIMxCQRSI24100pNDDDSew"
);

import Package from "@/model/package";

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

    const sessions = await stripeInstance.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "INR",

            product_data: {
              name: pkg.name,
            },
            unit_amount: Math.round(pkg.price * 100),
          },

          quantity: 1,
        },
      ],

      mode: "payment",
      success_url:
        "http://localhost:3000/dashboard/stripe/success?session_id={CHECKOUT_SESSION_ID}",

      cancel_url: "http://localhost:3000/dashboard/stripe/canceled",

      customer_email: user?.email,

      metadata: {
        pkgId: pkg._id.toString(),
      },
    });

    console.log(" stripe url", sessions);

    return NextResponse.json({ id: sessions.url });
  } catch (error) {
    console.log("error", error);
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
