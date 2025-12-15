import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { toast } from "react-toastify";

export const fetchCategoryById = createAsyncThunk(
  "categories/fetchCategoryById",

  async (id) => {
    try {
      const response = await fetch(`${process.env.API}/admin/categories/${id}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch category  : ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`error loading category ${error.message}`);
      throw error;
    }
  }
);

export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async () => {
    try {
      const response = await fetch(`${process.env.API}/admin/categories`);

      if (!response.ok) {
        throw new Error(`failed to fetch categories ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`erorr loading categories ${error.message}`);
      throw error;
    }
  }
);


  //fetch  allcategories fro  agent




export const fetchAgentCategories = createAsyncThunk(
  "categories/fetchAgentCategories",
  async () => {
    try {
      const response = await fetch(`${process.env.API}/agent/categories`);

      if (!response.ok) {
        throw new Error(`failed to fetch categories ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`erorr loading categories ${error.message}`);
      throw error;
    }
  }
);




export const fetchHomeCategories = createAsyncThunk(
  "categories/fetchHomeCategories",

  async () => {
    try {
      const response = await fetch(`${process.env.API}/categories`);

      if (!response.ok) {
        throw new Error(`failed to fetch categories ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`failed to loading categories ${error.message}`);
    }
  }
);

export const createCategory = createAsyncThunk(
  "categories/createCategory",

  async (categoryData) => {
    try {
      const response = await fetch(`${process.env.API}/admin/categories`, {
        method: "POST",
        headers: {
          "Content-Type": "aplication/json",
        },

        body: JSON.stringify(categoryData),
      });

      if (!response.ok) {
        throw new Error(`Failed to craete category ${response.status}`);
      }

      const data = await response.json();

      toast.success("category created successfully");

      return data;
    } catch (error) {
      toast.error(`error creating category ${error.message}`);

      throw error;
    }
  }
);

export const updateCategory = createAsyncThunk(
  "categories/updateCategory",

  async ({ id, categoryData }) => {
    try {
      const response = await fetch(`${process.env.API}/admin/categories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(categoryData),
      });

      if (!response.ok) {
        throw new Error(`Failed to update category ${response.status}`);
      }

      const data = await response.json();

      toast.success("category updated successfully");

      return data;
    } catch (error) {
      toast.error(`error updating category ${error.message}`);

      throw error;
    }
  }
);

export const deleteCategory = createAsyncThunk(
  "categories/deleteCategory",

  async (id) => {
    try {
      const response = await fetch(
        `${process.env.API}/admin/categories/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(`failed to delete category ${response.status}`);
      }

      toast.success("category deleted successfully");
      return id;
    } catch (error) {
      toast.error(`error deleting category ${error.message}`);
      throw error;
    }
  }
);

export const fetchCategoryListingsBySlug = createAsyncThunk(
  "categories/fetchCategoryListingsBySlug",

  async (slug) => {
    try {
      const response = await fetch(
        `${process.env.API}/categories-listings/${slug}`
      );

      if (!response.ok) {
        throw new Error(
          `failed to fetch lisitng for slug ${slug}   -- ${response.status}`
        );
      }

      return await response.json();
    } catch (error) {
      toast.error(`error loading listings for ${slug}   ${error.message}`);

      throw error;
    }
  }
);

const categorySlice = createSlice({
  name: "categories",

  initialState: {
    list: [],
    loading: false,
    error: null,
    homeCategories: [],
    agentCategories: [],
    listingsBySlug: [],
  },

  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(createCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        (state.loading = false), state.list.push(action.payload);
      })

      .addCase(createCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
  console.log("action.error.message;", action.error.message)


      })







      //fetch all categories

      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })








      //fetch all categories  for  agent

      .addCase(fetchAgentCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchAgentCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.agentCategories = action.payload;
      })
      .addCase(fetchAgentCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })









      // fetchHomeCategories

      .addCase(fetchHomeCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchHomeCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.homeCategories = action.payload;
      })
      .addCase(fetchHomeCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      //update category

      .addCase(updateCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updateCategory.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.list.findIndex((c) => c._id === action.payload._id);

        if (index !== 1) {
          state.list[index] = action.payload;
        }
      })

      .addCase(updateCategory.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message;
      })

      // detele category

      .addCase(deleteCategory.pending, (state, action) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(deleteCategory.fulfilled, (state, action) => {
        (state.loading = false),
          (state.list = state.list.filter((c) => c._id !== action.payload));
      })

      .addCase(deleteCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      //fetch Single Category

      .addCase(fetchCategoryById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchCategoryById.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.list.findIndex((c) => c._id === action.payload._id);

        if (index !== -1) {
          state.list[index] = action.payload;
        } else {
          state.list.push(action.payload);
        }
      })

      .addCase(fetchCategoryById.rejected, (state, action) => {
        (state.loading = false), (state.error = action.error.message);
      })

      //fetch category listing by slug

      .addCase(fetchCategoryListingsBySlug.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategoryListingsBySlug.fulfilled, (state, action) => {
        state.loading = false;
        state.listingsBySlug = action.payload;
      })

      .addCase(fetchCategoryListingsBySlug.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message;
      });
  },
});

export default categorySlice.reducer;
