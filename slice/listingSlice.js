import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


import { toast } from "react-toastify";

export const fetchListingById = createAsyncThunk(
  "listings/fetchListingById",

  async (id) => {
    try {
      const response = await fetch(`${process.env.API}/admin/listings/${id}`);
      if (!response.ok) {
        throw new Error(`failed to fetch listings ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`error loading listing ${error.message}`);
      throw error;
    }
  }
);

// fetch all listings { admin}

export const fetchListings = createAsyncThunk(
  "listings/fetchListins",

  async () => {
    try {
      const response = await fetch(`${process.env.API}/admin/listings`);

      if (!response.ok) {
        throw new Error(` failed to  fetch listings ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`error loading listins ${error.message}`);
    }
  }
);

//  fetch all pending listings

export const fetchPendingListings = createAsyncThunk(
  "listings/fetchPendingListings",

  async () => {
    try {
      const response = await fetch(`${process.env.API}/admin/listing-pending`);

      if (!response.ok) {
        throw new Error(`failed to fetch listings ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(` error loading listings ${error.message}`);

      throw error;
    }
  }
);

// fetch  listings for  home page

export const fetchHomeListings = createAsyncThunk(
  "listings/fetchHomeListings",
  async () => {
    try {
      const response = await fetch(`${process.env.API}/listings`);

      if (!response.ok) {
        throw new Error(`failed to fetch l;istings  ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`error loading listings ${error.message}`);
      throw error;
    }
  }
);

// create new listing

export const createListing = createAsyncThunk(
  "listings/createListing",
  async (listingData) => {
    try {
      const response = await fetch(`${process.env.API}/admin/listings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(listingData),
      });

      if (!response.ok) {
        throw new Error(`failed to create  listing ${response.ok}`);
      }

      const data = await response.json();

      toast.success("listing craeted successfully");
      return data;
    } catch (error) {
      toast.error(`error creating listing ${error.message}`);

      throw error;
    }
  }
);

export const updateListing = createAsyncThunk(
  "listings/updateListing",
  async ({ id, listingData }) => {
    try {
      const response = await fetch(`${process.env.API}/admin/listings/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(listingData),
      });

      if (!response.ok) {
        throw new Error(`faield to update listing ${response.status}`);
      }

      const data = await response.json();

      toast.success("listing updated successfully");

      return data;
    } catch (error) {
      toast.error(`error updating listing${error.message}`);

      throw error;
    }
  }
);

// delete listing

export const deleteListing = createAsyncThunk(
  "listings/deleteListing",

  async (id) => {
    try {
      const response = await fetch(`${process.env.API}/admin/listings/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`failed to  delete listing ${response.status}`);
      }

      toast.success("listing deleted successfully");

      return id;
    } catch (error) {
      toast.error(` error deleting  listing ${error.message}`);

      throw error;
    }
  }
);

export const fetchListingsBySlug = createAsyncThunk(
  "lisitngs/fetchLisitngsBySlug",

  async (slug) => {
    try {
      const response = await fetch(`${process.env.API}/get-listings/${slug}`);

      if (!response.ok) {
        throw new Error(
          `failed to fetch  listing for slug ${slug} = ${response.status}`
        );
      }

      const data = await response.json();

      return data;
    } catch (error) {
      toast.error(` error loading listings for slug`);

      throw error;
    }
  }
);

const listingSlice = createSlice({
  name: "listings",

  initialState: {
    list: [],
    homeListings: [],
    listingsBySlug: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(createListing.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(createListing.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload);
      })

      .addCase(createListing.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // fetch all  listings

      .addCase(fetchListings.pending, (state) => {
        state.loading = false;

        state.error = null;
      })

      .addCase(fetchListings.fulfilled, (state, action) => {
        state.loading = false;

        state.list = action.payload;
      })

      .addCase(fetchListings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // fetch  pending listing

      .addCase(fetchPendingListings.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(fetchPendingListings.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })

      .addCase(fetchPendingListings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // fetch  home  page listingSlice

      .addCase(fetchHomeListings.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(fetchHomeListings.fulfilled, (state, action) => {
        state.loading = false;
        state.homeListings = action.payload;
      })

      .addCase(fetchHomeListings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      //    update listing

      .addCase(updateListing.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updateListing.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.list.findIndex((i) => i._id === action.payload._id);

        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })

      .addCase(updateListing.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // delete  listings

      .addCase(deleteListing.pending, (state) => {
        state.loading = false;
        state.error = null;
      })

      .addCase(deleteListing.fulfilled, (state, action) => {
        state.loading = false;
        state.list = state.list.filter((i) => i._id !== action.payload);
      })

      .addCase(deleteListing.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // fetch  single  liating by  id

      .addCase(fetchListingById.pending, (state) => {
        state.loading = true;

        state.error = null;
      })
      .addCase(fetchListingById.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.list.findIndex((i) => i._id === action.payload._id);

        if (index !== -1) {
          state.list[index] = action.payload;
        } else {
          state.list.push(action.payload);
        }
      })

      .addCase(fetchListingById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // fetch listing by   slug

      .addCase(fetchListingsBySlug.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(fetchListingsBySlug.fulfilled, (state, action) => {
        state.loading = false;
        state.listingsBySlug = action.payload;
      })

      .addCase(fetchListingsBySlug.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});


 export default listingSlice.reducer