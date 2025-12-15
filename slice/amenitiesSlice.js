
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


import { toast } from "react-toastify";

export const fetchAmenityById = createAsyncThunk(
  "amenities/fetchAmenityById",

  async (id) => {
    try {
      const response = await fetch(`${process.env.API}/admin/amenities/${id}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch amenity : ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      toast.error(`error loading amenity : ${error.message}`);

      throw error;
    }
  }
);

export const fetchAmenities = createAsyncThunk(
  "amenities/fetchAmenities",

  async () => {
    try {
      const response = await fetch(`${process.env.API}/admin/amenities`);

      if (!response.ok) {
        throw new Error(`failed to fetch  amenities ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`error  loading amenities ${error.message}`);
      throw error;
    }
  }
);


// fetch  all amenities agent




export const fetchAgentAmenities = createAsyncThunk(
  "amenities/fetchAgentAmenities",

  async () => {
    try {
      const response = await fetch(`${process.env.API}/agent/amenities`);

      if (!response.ok) {
        throw new Error(`failed to fetch  amenities ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`error  loading amenities ${error.message}`);
      throw error;
    }
  }
);



export const fetchHomeAmenities = createAsyncThunk(
  "amenties/fetchHomeAmenities",

  async () => {
    try {
      const response = await fetch(`${process.env.API}/amenities`);

      if (!response.ok) {
        throw new Error(`failed to fetch amenites ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`error loading amenites ${error.message}`);

      throw error;
    }
  }
);

export const createAmenity = createAsyncThunk(
  "amenities/createAmenity",
  async (amenityData) => {
    try {
      const response = await fetch(`${process.env.API}/admin/amenities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(amenityData),
      });

      if (!response.ok) {
        throw new Error(`failed to create amenity ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      toast.error(`error creating  amenity ${error.message}`);
      throw error;
    }
  }
);

export const updateAmenity = createAsyncThunk(
  "amenities/updateAmenity",

  async ({ id, amenityData }) => {
    try {
      const response = await fetch(`${process.env.API}/admin/amenities/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(amenityData),
      });

      if (!response.ok) {
        throw new Error(`failed to update amenity ${response.status}`);
      }

      const data = await response.json();

      toast.success(`amenity updated successfully`);
      return data;
    } catch (error) {
      toast.error(`error updating amenity ${error.message}`);
      throw error;
    }
  }
);

export const deleteAmenity = createAsyncThunk(
  "amenities/deleteAmenity",

  async (id) => {
    try {
      const response = await fetch(`${process.env.API}/admin/amenities/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`failed to delete amenity ${response.status}`);
      }

      toast.success("amenity deleted successfully");
      return id;
    } catch (error) {
      toast.error(`error delting amenity ${error.message}`);

      throw error;
    }
  }
);

const amenitiesSlice = createSlice({
  name: "amenities",
  initialState: {
    list: [],
    loading: false,
    error: null,
    homeAmenities: [],
   agentAmenities:[]
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(createAmenity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(createAmenity.fulfilled, (state, action) => {
        state.loading = false;

        state.list.push(action.payload);
      })

      .addCase(createAmenity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })









      // fetch all amenities

      .addCase(fetchAmenities.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(fetchAmenities.fulfilled, (state, action) => {
        state.loading = false;

        state.list = action.payload;
      })

      .addCase(fetchAmenities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })







      
      // fetch all amenities  (agent)

      .addCase(fetchAgentAmenities.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(fetchAgentAmenities.fulfilled, (state, action) => {
        state.loading = false;

        state.agentAmenities = action.payload;
      })

      .addCase(fetchAgentAmenities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })








      // fetch home page  amenities

      .addCase(fetchHomeAmenities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchHomeAmenities.fulfilled, (state, action) => {
        state.loading = false;
        state.homeAmenities = action.payload;
      })

      .addCase(fetchHomeAmenities.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message;
      })

      // ypdate amenity

      .addCase(updateAmenity.pending, (state) => {
        state.loading = true;
        state.error = false;
      })

      .addCase(updateAmenity.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.list.findIndex((a) => a._id === action.payload._id);

        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })

      .addCase(updateAmenity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // delete  amenity

      .addCase(deleteAmenity.pending, (state) => {
        state.loading = Troubleshoot;
        state.error = null;
      })

      .addCase(deleteAmenity.fulfilled, (state, action) => {
        state.loading = false;
        state.list = state.list.filter((a) => a._id !== action.payload);
      })

      .addCase(deleteAmenity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // fetch  single amenity  by id id

      .addCase(fetchAmenityById.pending, (state) => {
        state.loading = false;
        state.error = null;
      })

      .addCase(fetchAmenityById.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.list.findIndex((a) => a._id === action.payload._id);

        if (index !== 1) {
          state.list[index] = action.payload;
        } else {
          state.list.push(action.payload);
        }
      })

      .addCase(fetchAmenityById.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message;
      });
  },
});



 export default  amenitiesSlice.reducer