"use client";

import { useEffect, useState } from "react";

import { Box, CircularProgress, Typography } from "@mui/material";

import ListingEditForm from "@/components/dashboard/admin/listing/edit/ListingEditForm";

import { useParams, useRouter } from "next/navigation";

import { fetchListingById, updateListing } from "@/slice/listingSlice";

import { useDispatch, useSelector } from "react-redux";

const EditListingPage = () => {
  const { id } = useParams();
  const router = useRouter();

  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);

  const [listingData, setListingData] = useState(null);

  const { loading: updateLoading } = useSelector(
    (state) => state.listings || {}
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await dispatch(fetchListingById(id)).unwrap();

        setListingData(data);
      } catch (error) {
        console.log("failed to fetch listing", error);

        router.push("/dashboard/admin/listing/list");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, dispatch, router]);

  const handleSubmit = async (values) => {
    try {
      await dispatch(
        updateListing({
          id,
          listingData: values,
        })
      ).unwrap();

      router.push("/dashboard/admin/listing/list");
    } catch (error) {
      console.log("failed to   update listing", error);
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 4,
        }}
      >
        <CircularProgress size={80} sx={{ color: "yellow" }} />
      </Box>
    );
  }

  if (!listingData) {
    <Box sx={{ textAlign: "center", mt: 4 }}>
      <Typography variant="h6">Lisitng not found</Typography>
    </Box>;
  }

  return (
    <Box>
      <Typography
        variant="h4"
        sx={{
          color: "  white",
        }}
      >
        Edit Listing
      </Typography>

      <ListingEditForm
        initialValues={listingData}
        onSubmit={handleSubmit}
        onCancel={() => router.push("/dashboard/admin/listing/list")}
        loading={updateLoading}
      />
    </Box>
  );
};

export default EditListingPage;
