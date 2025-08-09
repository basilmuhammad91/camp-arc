import { AsyncThunk, createAsyncThunk } from "@reduxjs/toolkit";
import DashboardService from "../../services/DashboardService";
import GetHelpService from "../../services/GetHelpService";

interface GetThunkArgs {
  name: string;
  filters: any;
}

  export const getDashboardCount: AsyncThunk<any, GetThunkArgs, {}> = createAsyncThunk(
    "getDashboardCount",
    async ({ name, filters }: GetThunkArgs) => {
      try {
        const response = await new GetHelpService().getHelpData(name, filters);
        return response; 
      } 
      catch (error) {
        console.log("error ===", error);
        return error;
      }
    }
  );

  export const getDashboardTracking: AsyncThunk<any, GetThunkArgs, {}> = createAsyncThunk(
    "getDashboardTracking",
    async ({ name, filters }: GetThunkArgs) => {
      try {
        const response = await new GetHelpService().getHelpData(name, filters);
        return response; 
      } 
      catch (error) {
        console.log("error ===", error);
        return error;
      }
    }
  );

  export const getDashboardVendors: AsyncThunk<any, GetThunkArgs, {}> = createAsyncThunk(
    "getDashboardVendors",
    async ({ name, filters }: GetThunkArgs) => {
      try {
        const response = await new GetHelpService().getHelpData(name, filters);
        return response; 
      } 
      catch (error) {
        console.log("error ===", error);
        return error;
      }
    }
  );

  export const getContractTypeGraphCount: AsyncThunk<any, GetThunkArgs, {}> = createAsyncThunk(
    "getContractTypeGraphCount",
    async ({ name, filters }: GetThunkArgs) => {
      try {
        const response = await new GetHelpService().getHelpData(name, filters);
        return response; 
      } 
      catch (error) {
        console.log("error ===", error);
        return error;
      }
    }
  );

  export const getMarketGraphCount: AsyncThunk<any, GetThunkArgs, {}> = createAsyncThunk(
    "getMarketGraphCount",
    async ({ name, filters }: GetThunkArgs) => {
      try {
        const response = await new GetHelpService().getHelpData(name, filters);
        return response; 
      } 
      catch (error) {
        console.log("error ===", error);
        return error;
      }
    }
  );

  export const getRegionGraphCount: AsyncThunk<any, GetThunkArgs, {}> = createAsyncThunk(
    "getRegionGraphCount",
    async ({ name, filters }: GetThunkArgs) => {
      try {
        const response = await new GetHelpService().getHelpData(name, filters);
        return response; 
      } 
      catch (error) {
        console.log("error ===", error);
        return error;
      }
    }
  );


  // export const getRegionCount = createAsyncThunk(
  //   "dashboardContractByRegion",
  //   async () => {
  //     const response = await new GetHelpService().getHelpData("dashboardContractByRegion", {});  
  //     return response;
  //   }
  // );


  // export const getMarketCount = createAsyncThunk(
  //   "dashboardContractByMarket",
  //   async () => {
  //     const response = await new GetHelpService().getHelpData("dashboardContractByMarket", {});  
  //     return response;
  //   }
  // );

  // export const getContractCount = createAsyncThunk(
  //   "dashboardContractByContractType",
  //   async () => {
  //     const response = await new GetHelpService().getHelpData("dashboardContractByContractType", {});  
  //     return response;
  //   }
  // );