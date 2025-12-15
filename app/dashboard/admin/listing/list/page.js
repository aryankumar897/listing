"use client";

import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { useRouter } from "next/navigation";

import { Box, Typography, Button, CircularProgress } from "@mui/material";

import LisitingTable from "@/components/dashboard/admin/listing/list/ListingTable";

import { fetchListings } from "@/slice/listingSlice";

const ListingsPage = () => {
  const dispatch = useDispatch();

  const router = useRouter();

  const { list: listings = [], loading } = useSelector(
    (state) => state.listings || {}
  );

  useEffect(() => {
    dispatch(fetchListings());
  }, [dispatch]);

  const handleEdit = (id) => {
    router.push(`/dashboard/admin/listing/edit/${id}`);
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            color: " white",
          }}
        >
          Listings Managment
        </Typography>

        <Button
          variant="contained"
          sx={{
            color: "white",
            backgroundColor: "#ff9a00",
            "&:hover": {
              backgroundColor: "#ff9a00",
            },
          }}
          onClick={() => router.push("/dashboard/admin/listing/create")}
        >
          AddNew Listing
        </Button>
      </Box>

      {loading ? (
        <Box>
          <CircularProgress size={80} sx={{ color: "yellow" }} />
        </Box>
      ) : (
        <LisitingTable listings={listings} onEdit={handleEdit} />
      )}
    </Box>
  );
};

export default ListingsPage;
