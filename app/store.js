import { configureStore } from "@reduxjs/toolkit";

import categoryReducer from "@/slice/categorySlice";

import amenitiesReducer from "@/slice/amenitiesSlice";
import locationReducer from "@/slice/locationSlice";
import agentlistingReducer from "@/slice/agentlistingSlice";
import listingReducer from "@/slice/listingSlice";

import packageReducer from "@/slice/packageSlice";
export const store = configureStore({
  reducer: {
    categories: categoryReducer,
    locations: locationReducer,
    amenities: amenitiesReducer,

    listings: listingReducer,
    agentlistings: agentlistingReducer,
    packages: packageReducer,
  },
});
