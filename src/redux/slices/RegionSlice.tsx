import { createSlice } from "@reduxjs/toolkit";
import { deleteRegionById, getAllRegions } from "../actions/RegionActions";

const initialState = {
  allRegionList: [],
  errorMessage: "",
  isLoading: false,
  isDeleteLoading:false,
  isSuccess: false
};

export const RegionSlice = createSlice({
  name: "region",
  initialState,
  reducers: {
    setAllRegionList: (state, action) => {
        state.allRegionList = action.payload;
      },
  },
  extraReducers: (builder) => {
    builder.addCase(getAllRegions.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getAllRegions.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.allRegionList = action.payload?.data?.value ?? null;
    });
    builder.addCase(getAllRegions.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.errorMessage = action.payload as string;      
    });

    // ---------DELETE REGION BY ID----------
    builder.addCase(deleteRegionById.pending, (state, action) => {
        state.isDeleteLoading = true;
      });
      builder.addCase(deleteRegionById.fulfilled, (state, action) => {
        state.isDeleteLoading = false;
        state.isSuccess = true;
      });
      builder.addCase(deleteRegionById.rejected, (state, action) => {
        state.isDeleteLoading = false;
        state.isSuccess = true;
      });
  },
});

export const { setAllRegionList } = RegionSlice.actions;

export default RegionSlice.reducer;
