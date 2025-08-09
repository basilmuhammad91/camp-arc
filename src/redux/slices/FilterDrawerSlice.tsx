import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  filterDrawerOpen: false,
};

export const FilterDrawerSlice = createSlice({
  name: "filterDrawer",
  initialState,
  reducers: {
    setfilterDrawerOpen: (state, action) => {
        state.filterDrawerOpen = action.payload;
      },
  },
});

export const { setfilterDrawerOpen } = FilterDrawerSlice.actions;

export default FilterDrawerSlice.reducer;
