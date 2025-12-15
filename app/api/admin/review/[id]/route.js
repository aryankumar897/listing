import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Review from "@/model/review";

export async function PUT(request, { params }) {
  await dbConnect();

  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { err: "review is is required" },
        { status: 400 }
      );
    }
    const body = await request.json();

    const { rating, review, is_approved } = body;

    const existingReview = await Review.findById(id);

    if (!existingReview) {
      return NextResponse.json({ err: "review  not found" }, { status: 400 });
    }
    const updateData = {};
    if (rating !== undefined) {
      if (rating < 1 || rating > 5) {
        return NextResponse.json({ err: "review  not found" }, { status: 400 });
      }

      updateData.rating = rating;
    }

    if (review !== undefined) {
      if (review.length === 0) {
        return NextResponse.json(
          { err: "review text  can not be empty" },
          { status: 400 }
        );
      }

      updateData.review = review;
    }

    if (is_approved !== undefined) {
      updateData.is_approved = is_approved;
    }

    const updatedReview = await Review.findByIdAndUpdate(
      id,

      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    return NextResponse.json(updatedReview);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  await dbConnect();

  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        {
          err: "reviews is isa required",
        },
        { status: 400 }
      );
    }

    const deletedReview = await Review.findByIdAndDelete(id);

    if (!deletedReview) {
      return NextResponse.json(
        {
          err: "reviews  not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { messages: "Review deleted sucsseddully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
