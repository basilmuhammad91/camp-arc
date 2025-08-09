import { createSlice } from "@reduxjs/toolkit";
import {
  deleteContractById,
  fieldsByContractType,
  getContractTrackingList,
  getContractTypeList,
  getContractsDocument,
  getSingleContract,
  getSingleContractRecord,
} from "../actions/ContractActions";

const initialState = {
  contractTypeData: [],
  selectedContractTypeData: null,
  isLoading: false,
  isSuccess: false,
  errorMessage: "",
  contractTrackingList: [],
  fieldsByContractType:[],
  singleContractRecord: {},
  statusFinalObject: {},
  contractDocuments: [],
  singleContract:{}
};

export const ContractSlice = createSlice({
  name: "contract",
  initialState,
  reducers: {
    setContractTypeData: (state, action) => {
      state.contractTypeData = action.payload;
    },
    setSelectedContractTypeData: (state, action) => {
      state.selectedContractTypeData = action.payload;
    },
    setContractTrackingList: (state, action) => {
      state.contractTrackingList = action.payload;
    },
    setStatusFinalObject: (state, action) => {
      state.statusFinalObject = action.payload;
    },
    setContractDocuments: (state, action) => {
      state.contractDocuments = action.payload;
    },
    setfieldsByContractType: (state, action) => {
      state.fieldsByContractType = action.payload;
    },
  },
  extraReducers: (builder) => {
    // ------GET CONTRACT TYPE----------------
    builder.addCase(getContractTypeList.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getContractTypeList.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.contractTypeData = action.payload?.data?.value ?? null;
    });
    builder.addCase(getContractTypeList.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.errorMessage = action.payload as string;
    });

    // ------GET CONTRACT TRACKING LIST----------------
    builder.addCase(getContractTrackingList.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getContractTrackingList.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.contractTrackingList = action.payload?.data?.value ?? null;
    });
    builder.addCase(getContractTrackingList.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.errorMessage = action.payload as string;
    });

    // ------GET CONTRACT SINGLE RECORD----------------
    builder.addCase(getSingleContractRecord.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getSingleContractRecord.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.singleContractRecord = action.payload?.data ?? null;
    });
    builder.addCase(getSingleContractRecord.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.errorMessage = action.payload as string;
    });

    ////deleteContract
    builder.addCase(deleteContractById.pending, (state, action) => {
      state.isLoading = false;
    });
    builder.addCase(deleteContractById.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
    });
    builder.addCase(deleteContractById.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
    });

    // ////deleteContract
    builder.addCase(getContractsDocument.pending, (state, action) => {
      state.isLoading = false;
    });
    builder.addCase(getContractsDocument.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
    });
    builder.addCase(getContractsDocument.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
    });

    //////////////////get singel record////////////////////
    builder.addCase(getSingleContract.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getSingleContract.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.singleContract= action.payload?.data ?? null;
    });
    builder.addCase(getSingleContract.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.errorMessage = action.payload as string;
    });


/////////////////////fieldsByContractType///////////////////
    builder.addCase(fieldsByContractType.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fieldsByContractType.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.fieldsByContractType = action.payload?.data?.value ?? null;
    });
    builder.addCase(fieldsByContractType.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.errorMessage = action.payload as string;
    });
  },
  
});

export const {
  setContractTypeData,
  setSelectedContractTypeData,
  setContractTrackingList,
  setStatusFinalObject,
  setContractDocuments,
  setfieldsByContractType
} = ContractSlice.actions;

export default ContractSlice.reducer;
