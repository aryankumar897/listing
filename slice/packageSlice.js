import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { toast } from "react-toastify";

export const fetchPackageById = createAsyncThunk(
  "packages/fetchPackageById",

  async (id) => {
    try {
      const response = await fetch(`${process.env.API}/admin/package/${id}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch  package  : ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`error loading  package ${error.message}`);
      throw error;
    }
  }
);

export const fetchPackages = createAsyncThunk(
  "packages/fetchPackages",
  async () => {
    try {
      const response = await fetch(`${process.env.API}/admin/package`);

      if (!response.ok) {
        throw new Error(`failed to fetch package ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`erorr loading package ${error.message}`);
      throw error;
    }
  }
);

export const fetchHomePackages = createAsyncThunk(
  "packages/fetchHomePackages",

  async () => {
    try {
      const response = await fetch(`${process.env.API}/package`);

      if (!response.ok) {
        throw new Error(`failed to fetch package ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`failed to loading  package ${error.message}`);
    }
  }
);

export const createPackage = createAsyncThunk(
  "packages/createPackage",

  async (packageData) => {
    try {
      const response = await fetch(`${process.env.API}/admin/package`, {
        method: "POST",
        headers: {
          "Content-Type": "aplication/json",
        },

        body: JSON.stringify(packageData),
      });

      if (!response.ok) {
        throw new Error(`Failed to craete package ${response.status}`);
      }

      const data = await response.json();

      toast.success("package created successfully");

      return data;
    } catch (error) {
      toast.error(`error creating package ${error.message}`);

      throw error;
    }
  }
);

export const updatePackage = createAsyncThunk(
  "packages/updatePackage",

  async ({ id, packageData }) => {
    try {
      const response = await fetch(`${process.env.API}/admin/package/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(packageData),
      });

      if (!response.ok) {
        throw new Error(`Failed to update  package ${response.status}`);
      }

      const data = await response.json();

      toast.success(" package updated successfully");

      return data;
    } catch (error) {
      toast.error(`error updating  package ${error.message}`);

      throw error;
    }
  }
);

export const deletePackage = createAsyncThunk(
  "packages/deletePackage",

  async (id) => {
    try {
      const response = await fetch(`${process.env.API}/admin/package/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`failed to delete package ${response.status}`);
      }

      toast.success("package deleted successfully");
      return id;
    } catch (error) {
      toast.error(`error deleting package ${error.message}`);
      throw error;
    }
  }
);

export const fetchCheckOutPackageById = createAsyncThunk(
  "packages/fetchCheckOutPackageById",

  async (id) => {
    try {
      const response = await fetch(`${process.env.API}/get-package/${id}`);

      if (!response.ok) {
        throw new Error(`failed to  fetch  package ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error("error loading package");

      throw error;
    }
  }
);

const packageSlice = createSlice({
  name: "packages",

  initialState: {
    list: [],
    loading: false,
    error: null,
    homePackages: [],
    checkOutlist:[]
  },

  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(createPackage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPackage.fulfilled, (state, action) => {
        state.loading = false
        
        state.list.push(action.payload);
      })

      .addCase(createPackage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        console.log("action.error.message;", action.error.message);
      })

      //fetch all packges

      .addCase(fetchPackages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchPackages.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchPackages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

    
     
     
      // fetchHome Package

      .addCase(fetchHomePackages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchHomePackages.fulfilled, (state, action) => {
        state.loading = false;
        state.homePackages = action.payload;
      })
      .addCase(fetchHomePackages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      //update  package

      .addCase(updatePackage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updatePackage.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.list.findIndex((c) => c._id === action.payload._id);

        if (index !== 1) {
          state.list[index] = action.payload;
        }
      })

      .addCase(updatePackage.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message;
      })

      // detele  package

      .addCase(deletePackage.pending, (state, action) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(deletePackage.fulfilled, (state, action) => {
        state.loading = false
          state.list = state.list.filter((c) => c._id !== action.payload)
      })

      .addCase(deletePackage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      //fetch Single  package by ID

      .addCase(fetchPackageById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchPackageById.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.list.findIndex((c) => c._id === action.payload._id);

        if (index !== -1) {
          state.list[index] = action.payload;
        } else {
          state.list.push(action.payload);
        }
      })

      .addCase(fetchPackageById.rejected, (state, action) => {
        state.loading = false
        
        state.error = action.error.message
      })

      //fetch  checkout package

      .addCase(fetchCheckOutPackageById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCheckOutPackageById.fulfilled, (state, action) => {
        state.loading = false;
        state.checkOutlist = action.payload;
      })

      .addCase(fetchCheckOutPackageById.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message;
      });
  },
});

export default packageSlice.reducer;
