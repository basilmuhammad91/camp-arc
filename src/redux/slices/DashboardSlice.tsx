import { createSlice } from "@reduxjs/toolkit";
import {
  getContractTypeList,
} from "../actions/ContractActions";
import { getContractTypeGraphCount, getDashboardCount, getDashboardTracking, getDashboardVendors, getMarketGraphCount, getRegionGraphCount } from "../actions/DashboardAction";

const initialState = {
  contractTopCount: null,
  isLoading: false,
  isSuccess: false,
  errorMessage: "",
  dashboardCount: null,
  dashboardTrackingList: [],
  dashboardVendors: null,
  applicationInnerWidth: null,
  contractGraph: [],
  marketGraph: [],
  regionGraph: []
};

export const DashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    // setApplicationInnerWidth: (state, action) => {
    //   state.applicationInnerWidth = action.payload;
    // },
  },
  extraReducers: (builder) => {

    // ------GET DASHBOARD COUNT----------------
    builder.addCase(getDashboardCount.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getDashboardCount.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.dashboardCount = action.payload?.data?.value ?? null;
    });
    builder.addCase(getDashboardCount.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
    });

    // ------GET DASHBOARD TRACKING----------------
    builder.addCase(getDashboardTracking.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getDashboardTracking.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.dashboardTrackingList = action.payload?.data?.value ?? null;
    });
    builder.addCase(getDashboardTracking.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
    });

    // ------GET DASHBOARD VENDORS----------------
    builder.addCase(getDashboardVendors.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getDashboardVendors.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.dashboardVendors = action.payload?.data?.value ?? null;
    });
    builder.addCase(getDashboardVendors.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
    });

    // -----------------GET DAHSBOARD CONTRACT GRAPH COUNT------------
    builder.addCase(getContractTypeGraphCount.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getContractTypeGraphCount.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.contractGraph = action.payload?.data?.value ?? null;
    });
    builder.addCase(getContractTypeGraphCount.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.errorMessage = action.payload as string;
    });

    // -----------------GET DAHSBOARD MARKET GRAPH COUNT------------
    builder.addCase(getMarketGraphCount.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getMarketGraphCount.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.marketGraph = action.payload?.data?.value ?? null;
    });
    builder.addCase(getMarketGraphCount.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.errorMessage = action.payload as string;
    });

    // -----------------GET DAHSBOARD REGION GRAPH COUNT------------
    builder.addCase(getRegionGraphCount.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getRegionGraphCount.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.regionGraph = action.payload?.data?.value ?? null;
    });
    builder.addCase(getRegionGraphCount.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.errorMessage = action.payload as string;
    });
  },
});

export const { } =
  DashboardSlice.actions;

export default DashboardSlice.reducer;
