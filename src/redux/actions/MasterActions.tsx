import { AsyncThunk, createAsyncThunk } from "@reduxjs/toolkit";
import MasterService from "../../services/MasterService";
import GetHelpService from "../../services/GetHelpService";

interface GetThunkArgs {
  name: string;
  filters: any;
}

export const getMasterList: AsyncThunk<any, GetThunkArgs, {}> = createAsyncThunk(
  "getMasterList",
  async ({ name, filters }: GetThunkArgs) => {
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



export const getSingleEntityRecord = createAsyncThunk(
  "getSingleEntityRecord",
  async (entityId: number | null) => {
    const response = await new MasterService().getSingleEntityRecord(entityId);

    console.debug("Contract===", response)
    return response;
  }
);