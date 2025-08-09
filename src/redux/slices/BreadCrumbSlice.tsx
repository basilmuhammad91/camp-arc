import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  singleListData: [],
};

export const BreadCrumbSlice = createSlice({
  name: "BreadCrumb",
  initialState,
  reducers: {
    setSingleListData: (state, action) => {
        state.singleListData = action.payload;
      },
  }
});

export const { setSingleListData } = BreadCrumbSlice.actions;

export default BreadCrumbSlice.reducer;

