import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  filterChipsData: [],
};

export const FilterChipsSlice = createSlice({
  name: "FilterChips",
  initialState,
  reducers: {
    setfilterChipsData: (state, action) => {
        state.filterChipsData = action.payload;
      },
  }
});

export const { setfilterChipsData } = FilterChipsSlice.actions;

export default FilterChipsSlice.reducer;

