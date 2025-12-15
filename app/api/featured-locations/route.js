import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbConnect";
import Locations from "@/model/locations";


export async function GET() {
  await dbConnect();

  try {
    const featuredLocations = await Locations.aggregate([
    
      {
        $match: {
          show_at_home: true,
          status: true,
        },
      },
      
      {
        $lookup: {
          from: "listings",
          let: { locationId: "$_id" }, 
          pipeline: [
            {
              $match: {

                $expr: { $eq: ["$location_id", "$$locationId"] },
           
                status: true,
                is_approved: true,
              },
            },
         
            { $sort: { _id: -1 } },
        
            { $limit: 8 },
         
            {
              $lookup: {
                from: "categories", 
                localField: "category_id", 
                foreignField: "_id", 
                as: "category_data",
              },
            },
       
            {
              $lookup: {
                from: "locations",
                localField: "location_id", 
                foreignField: "_id",
                as: "location_data", 
              },
            },
      
            {
              $unwind: {
                path: "$category_data",
                preserveNullAndEmptyArrays: true,
              },
            },
       
            {
              $unwind: {
                path: "$location_data",
                preserveNullAndEmptyArrays: true,
              },
            },
           
            {
              $addFields: {
                "category_id": "$category_data",
                "location_id": "$location_data", 
              },
            },
        
            {
              $project: {
                category_data: 0,
                location_data: 0,
              },
            },
          ],
          as: "listings", 
        },
      },
    ]);

    console.log(
      "Featured Locations with Populated Listings:",
      JSON.stringify(featuredLocations, null, 2)
    );
    return NextResponse.json(featuredLocations);
  } catch (err) {

     console.log("error====>" , err)
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}