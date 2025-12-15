import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Category from "@/model/category";

import Listing from "@/model/listings";


export async function GET(req, context) {
  await dbConnect();


 const { slug } = await context.params;



 
  try {
   

    if (!slug) {
      return NextResponse.json(
        {
          error: "Missing category slug",
        },
        { status: 400 }
      );
    }

    const category = await Category.findOne({
      slug: slug.trim(),
    });

    if (!category) {
      return NextResponse.json(
        {
          error: "category not found",
        },
        { status: 404 }
      );
    }

    const [listings] = await Promise.all([
      Listing.find({
        category_id: category._id
      })
        .sort({ createdAt: -1 })

        .populate("category_id")
        .populate("location_id")
        .lean(),
    ]);

    console.log("listings", listings);

    return NextResponse.json(listings);
  } catch (error) {
    console.log("errorerror", error);
    return NextResponse.json(
      { error: error.message },
      {
        status: 500,
      }
    );
  }
}
