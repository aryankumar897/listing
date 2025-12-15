import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbConnect";
import Order from "@/model/order";

// GET: Fetch all categories
export async function PUT(req, context) {
  await dbConnect();

  const { id } = await context?.params;

  const { payment_status } = await req.json();
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      id,

      { payment_status },
      { new: true }
    );
    if (!updatedOrder) {
      return NextResponse.json({ success: false, message: "order not  found" });
    }

    return NextResponse.json({
      success: true,
      data: updatedOrder,
    });
  } catch (err) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
