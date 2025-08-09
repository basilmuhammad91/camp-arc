import { createSlice } from "@reduxjs/toolkit";
import {
  createVendorCOI,
  getAllVendors,
  getExpireContract,
  getVendorContracts,
  getVendorDetail,
  getcontractByVendorID,
} from "../actions/VendorActions";
import { store } from "../store";
import { useDispatch } from "react-redux";
import { useAppDispatch } from "../../utils/ReduxUtils";
import DateUtils from "../../utils/DateUtils";

interface vendorInitialStateType {
  isLoading: boolean;
  isSuccess: boolean;
  vendorDetail: any[] | null;
  vendorsData: {}[] | null;
  vendorFormInfo: {} | null;
  errorMessage: string;
  vendorCOIs: any[] | null;
  vendorCOIRecord: {} | null;
  isSuccessCreateCOI: boolean;
  vendorContracts:{}[] | null;
  ContractReacord: any[] | null;
  ExpiringData: {}[] | null;
  vendorContractsById:{}[]|null;
}

const initialState: vendorInitialStateType = {
  vendorsData: [],
  ExpiringData:[],
  vendorFormInfo: null,
  vendorDetail: [],
  isLoading: false,
  isSuccess: false,
  errorMessage: "",
  vendorCOIs: [],
  vendorCOIRecord: {},
  isSuccessCreateCOI: false,
  vendorContracts:[],
  ContractReacord:[],
  vendorContractsById:[]
};

export const VendorSlice = createSlice({
  name: "vendor",
  initialState,
  reducers: {
    setVendorsData: (state, action) => {
      state.vendorsData = action.payload;
    },
    setVendorFormInfo: (state, action) => {
      state.vendorFormInfo = action.payload;
    },
    setExpiringData: (state, action) => {
      state.ExpiringData = action.payload;
    },
    // setVendorDetail: (state, action) => {
    //   state.vendorDetail = action.payload;
    // },
    setVendorCOIRecord: (state, action) => {
      state.vendorCOIRecord = action.payload;
    },
    setVendorSingleRecord:(state, action) => {
      state.ContractReacord = action.payload;
    },
    setvendorContractsById:(state, action) => {
      state.vendorContractsById = action.payload;
    },
  },
  extraReducers: (builder) => {
    // ---------- GET VENDOR DETAILS BY ID-------
    builder.addCase(getVendorDetail.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getVendorDetail.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.vendorDetail = action.payload?.data ?? null;
      state.vendorCOIs = action.payload?.data?.vendorCOIs ?? null;
      state.ContractReacord = action.payload?.data?.contracts ?? null;
      if (action?.payload) {
        state.isSuccessCreateCOI = false;
      }
    });
    builder.addCase(getVendorDetail.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.errorMessage = action.payload as string;
    });

    // -------GET ALL VENDORS---------
    builder.addCase(getAllVendors.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getAllVendors.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.vendorsData = action.payload?.data?.value ?? null;
    });
    builder.addCase(getAllVendors.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.errorMessage = action.payload as string;
    });

    // -------CREATE VENDORS COI---------
    builder.addCase(createVendorCOI.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(createVendorCOI.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccessCreateCOI = true;
    });
    builder.addCase(createVendorCOI.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccessCreateCOI = false;
      state.errorMessage = action.payload as string;
    });

    // -------GET VENDOR CONTRACTS BY ID---------
    builder.addCase(getVendorContracts.pending, (state, action) => {
        state.isLoading = true;
      });
      builder.addCase(getVendorContracts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.vendorContracts = action.payload?.data ?? null;
      });
      builder.addCase(getVendorContracts.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.errorMessage = action.payload as string;
      });


      ///////getAllExpireingContract
     
      builder.addCase(getExpireContract.pending, (state, action) => {
        state.isLoading = true;
      });
      builder.addCase(getExpireContract.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.ExpiringData = action.payload?.data?.value.map((item: any) => ({
          ...item,
          created: DateUtils.getDate(item?.created),
          modified: DateUtils.getDate(item?.modified),
          expiringDate: DateUtils.getDate(item?.expiringDate),
        })) ?? null;
      });
      builder.addCase(getExpireContract.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.errorMessage = action.payload as string;
      });
      
      ////get contracts by vendor id
      builder.addCase(getcontractByVendorID.pending, (state, action) => {
        state.isLoading = true;
      });
      builder.addCase(getcontractByVendorID.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.vendorContractsById = action.payload?.data ?? null;
      });
      builder.addCase(getcontractByVendorID.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.errorMessage = action.payload as string;
      });
  },

});








// [getVendorDetail.pending]:  (state: any) => {
//   state.isLoading = true;
// },
// [getVendorDetail.fulfilled]: (state: any, action: PayloadAction<string>) => {
//   state.isLoading = false;
//   state.isSuccess = true;
//   state.data = payload;
// },
// [getVendorDetail.rejected]: (state, action: PayloadAction<string>) => {
//   state.isLoading = false;
//   state.isSuccess = false;
//   state.errorMessage = payload
// }

export const {
  setVendorsData,
  setVendorFormInfo,
  setExpiringData,
  //   setVendorDetail,
  setVendorCOIRecord,
  setVendorSingleRecord,
  setvendorContractsById
} = VendorSlice.actions;

export default VendorSlice.reducer;
// export type AppDispatch = typeof store.dispatch;
// export const useAppDispatch = () => useDispatch<AppDispatch>();
