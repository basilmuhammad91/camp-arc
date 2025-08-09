import { createSlice } from "@reduxjs/toolkit";
import { getPortalNavigation } from "../actions/NavigationAction";

const initialState = {
  navigationList: [],
  transformNavigation:[],
  errorMessage: "",
  isLoading: false,
  isSuccess: false,
  activeMenu:0
};

export const NavigationSlice = createSlice({
  name: "navigation",
  initialState,
  reducers: {
    setTranformNavigation: (state, action) => {
      state.transformNavigation = action.payload;
    },
    setActiveMenus: (state, action) => {
      state.activeMenu = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getPortalNavigation.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getPortalNavigation.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.navigationList = action.payload?.data?.value ?? null;
    });
    builder.addCase(getPortalNavigation.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.errorMessage = action.payload as string;      
    });
  },
});

export const {setTranformNavigation,setActiveMenus} = NavigationSlice.actions;

export default NavigationSlice.reducer;
