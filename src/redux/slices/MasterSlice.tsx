import { createSlice } from "@reduxjs/toolkit";
import { getMasterList, getSingleEntityRecord } from "../actions/MasterActions";

// interface masterInitialStateType {
//   isLoading: boolean;
//   isSuccess: boolean;
//   masterListData: any[] | null;
//   errorMessage: string;
// }

const initialState = {
  masterListData: [],
  errorMessage: "",
  isLoading: false,
  isSuccess: false,
  getEntityData: {},
  isLoadingSingleRecord: false
};

export const MasterSlice = createSlice({
  name: "master",
  initialState,
  reducers: {
    setMasterList: (state, action) => {
        state.masterListData = action.payload;
      },
  },
  extraReducers: (builder) => {
    builder.addCase(getMasterList.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getMasterList.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.masterListData = action.payload?.data?.value ?? null;
    });
    builder.addCase(getMasterList.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.errorMessage = action.payload as string;
    });

    ///getEntity
    builder.addCase(getSingleEntityRecord.pending, (state, action) => {
      state.isLoadingSingleRecord = true;
    });
    builder.addCase(getSingleEntityRecord.fulfilled, (state, action) => {
      state.isLoadingSingleRecord = false;
      state.isSuccess = true;
      state.getEntityData = action.payload?.data ?? null;
    });
    builder.addCase(getSingleEntityRecord.rejected, (state, action) => {
      state.isLoadingSingleRecord = false;
      state.isSuccess = true;
      state.errorMessage = action.payload as string;
    });

  },
});

export const { setMasterList } = MasterSlice.actions;

export default MasterSlice.reducer;
