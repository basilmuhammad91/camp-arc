import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  InputData: "",
};

export const SearchFilterSlice = createSlice({
  name: "InputData",
  initialState,
  reducers: {
    setInputData: (state, action) => {
        state.InputData = action.payload;
      },
  }
});

export const { setInputData } = SearchFilterSlice.actions;

export default SearchFilterSlice.reducer;

