import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Review from "@/model/review";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/utils/authOptions";

export async function POST(req) {
  await dbConnect();

  const body = await req.json();

    
    
     console.log("body" , body)
  const { listing_id, rating, review } = body;

  try {
    const session = await getServerSession(authOptions);

    const user_id = session?.user?._id

    if (!session) {
      return NextResponse.json({ err: "Unauthorized" }, { status: 401 });
    }

    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json({ err: "invalid  rating" }, { status: 400 });
    }

    if (!review || review.trim().length === 0) {
      return NextResponse.json(
        { err: "review  message is reuqired" },
        { status: 400 }
      );
    }

    const savedReview = await Review.create({
      rating,
      review,
      user_id,
      listing_id,
    });

    console.log("saved review", savedReview);

    return NextResponse.json(savedReview);
  } catch (error) { 
      
       console.log("saved review"  ,error )
      
       return NextResponse.json({err:error.message} , {status:500})
  }
}
