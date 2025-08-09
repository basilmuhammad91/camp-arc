import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  navDrawerOpen: false,
};

export const DrawerSlice = createSlice({
  name: "master",
  initialState,
  reducers: {
    setNavDrawerOpen: (state, action) => {
        state.navDrawerOpen = action.payload;
      },
  },
});

export const { setNavDrawerOpen } = DrawerSlice.actions;

export default DrawerSlice.reducer;
