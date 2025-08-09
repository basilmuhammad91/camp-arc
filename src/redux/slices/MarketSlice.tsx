import { createSlice } from "@reduxjs/toolkit";
import { deleteMarketById, getAllMarkets } from "../actions/MarketActions";

const initialState = {
  allMarketList: [],
  errorMessage: "",
  isLoading: false,
  isSuccess: false,
  isDeleteLoading: false
};

export const MarketSlice = createSlice({
  name: "market",
  initialState,
  reducers: {
    setAllMarketList: (state, action) => {
        state.allMarketList = action.payload;
      },
  },
  extraReducers: (builder) => {
    builder.addCase(getAllMarkets.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getAllMarkets.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.allMarketList = action.payload?.data?.value ?? null;
    });
    builder.addCase(getAllMarkets.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.errorMessage = action.payload as string;      
    });
    
    // ---------DELETE REGION BY ID----------
    builder.addCase(deleteMarketById.pending, (state, action) => {
        state.isDeleteLoading = true;
      });
      builder.addCase(deleteMarketById.fulfilled, (state, action) => {
        state.isDeleteLoading = false;
        state.isSuccess = true;
      });
      builder.addCase(deleteMarketById.rejected, (state, action) => {
        state.isDeleteLoading = false;
        state.isSuccess = true;
      });
  },
});

export const { setAllMarketList } = MarketSlice.actions;

export default MarketSlice.reducer;
