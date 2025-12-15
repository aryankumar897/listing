import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbConnect";
import Chat from "@/model/chat";

export async function GET(request) {
  await dbConnect();

  try {
    const { searchParams } = new URL(request.url);

    // Get sender_id and receiver_id directly
    const sender_id = searchParams.get("sender_id");
    const receiver_id = searchParams.get("receiver_id");
    const listing_id = searchParams.get("listing_id");

    let query = {};

    if (sender_id && receiver_id) {
      // Get conversation between two specific users
      query = {
        $or: [
          { sender_id: sender_id, receiver_id: receiver_id },
          { sender_id: receiver_id, receiver_id: sender_id },
        ],
      };
    } else if (sender_id) {
      // Get all messages where user is either sender or receiver
      query = {
        $or: [{ sender_id: sender_id }, { receiver_id: sender_id }],
      };
    } else {
      return NextResponse.json(
        { error: "Invalid parameters. sender_id is required" },
        { status: 400 }
      );
    }

    // Add listing_id filter if provided
    if (listing_id) {
      query.listing_id = listing_id;
    }

    const messages = await Chat.find(query).sort({ createdAt: 1 });
    return NextResponse.json(messages);
  } catch (err) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
