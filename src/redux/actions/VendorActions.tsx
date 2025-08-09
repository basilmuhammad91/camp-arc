import { AsyncThunk, createAsyncThunk } from "@reduxjs/toolkit";
import VendorService from "../../services/VendorService";
import { store } from "../store";
import { setOpenCreateCOIModal } from "../slices/ModalSlice";
import GetHelpService from "../../services/GetHelpService";
import { message } from "antd";
import DateUtils from "../../utils/DateUtils";

interface GetVendorsThunkArgs {
  name: string;
  filters: any;
}

export const getVendorDetail = createAsyncThunk(
  "getVendorDetail",
  async (vendorId: string | null) => {
    // try {
    const response = await new VendorService().getSingleVendor(vendorId);
    return response;
    // } catch (error: any) {
    //   console.log("ReduxActionError====", error);
    //   return error.message;
    // }
  }
);

// export const getAllVendors = createAsyncThunk<GetVendorsThunkArgs>(
//     "getAllVendors",
//     async ({ name, filters}, {rejectWithValue } ) => {
//       // try {
//       console.log("filters===", name, filters)
//       const response = await new GetHelpService().getHelpData(name, filters);  
//       return response;
//     }
//   );

export const getAllVendors: AsyncThunk<any, GetVendorsThunkArgs, {}> = createAsyncThunk(
  "getAllVendors",
  async ({ name, filters }: GetVendorsThunkArgs) => {
    try {
      const response = await new GetHelpService().getHelpData(name, filters);
      return response;  // Assuming response is an AxiosResponse and you want to return the data part
    } 
    catch (error) {
      // Handle errors and reject with a value
      console.log("error ===", error);
      return error;
    }
  }
);



  export const createVendorCOI = createAsyncThunk(
    "createVendorCOI",
    async (body: string | null) => {
      // try {
      const response = await new VendorService().createVendorCOI(body);
      if(response){
        store.dispatch(setOpenCreateCOIModal(false));
      }
      return response;
    }
  );

  export const getVendorContracts = createAsyncThunk(
    "getVendorContracts",
    async (vendorId: string | null) => {
      const response = await new VendorService().getVendorContracts(vendorId);
      return response;
    }
  );

  export const getExpireContract = createAsyncThunk(
    "expiringContract",
    async () => {
      const response = await new GetHelpService().getHelpData("expiringContract", {}); 
      return response;
    }
  );
  export const getcontractByVendorID: AsyncThunk<any, GetVendorsThunkArgs, {}> = createAsyncThunk(
    "getcontractByVendorID",
    async ({ name, filters }: GetVendorsThunkArgs) => {
      try {
        const response = await new GetHelpService().getHelpData(name, filters);
        return response;  // Assuming response is an AxiosResponse and you want to return the data part
      } 
      catch (error) {
        // Handle errors and reject with a value
        console.log("error ===", error);
        return error;
      }
    }
  );

  export const deleteContractById = createAsyncThunk(
    "deleteContractByID",
    async ({ contractId, vendorId }: { contractId: number; vendorId: string }) => {
      try {
        console.log("Deleting contract...");
        const response = await new VendorService().deleteVendorCOI(contractId);
        console.log(response,"response")
  
        if (response?.status === 200) {
          console.log("Contract deleted successfully");
          store.dispatch(getVendorDetail(vendorId));
          // message.success("Record Deleted Successfully.");
        }
  
        return response;
      } catch (error) {
        console.error("Error deleting contract:", error);
        return error;
      }
    }
  );
  

  // export const getcontractByVendorID = createAsyncThunk(
  //   "getcontractByVendorID",
  //   async (vendorId: string | null) => {
  //     // try {
  //     const response = await new VendorService().getcontractByVendorID(vendorId);
  //     return response;
  //   }
  // );

// export const updateVendorCOI = createAsyncThunk(
//     "updateVendorCOI",
//     async (vendorId: string | null, body:any) => {
//       // try {
//       const response = await new VendorService().updateVendorCOI(body, vendorId);
//       console.log("ReduxAction====", response);
  
//       return response;
//     }
//   );



