import { AsyncThunk, createAsyncThunk } from "@reduxjs/toolkit";
import UserService from "../../services/UserService";
import GetHelpService from "../../services/GetHelpService";
import { message } from "antd";
import { purgeData, store } from "../store";
import { setPermissionData } from "../slices/UserSlice";
import { azureLoginUrl } from "../../authConfig";

interface GetThunkArgs {
  name: string;
  filters: any;
}

export const getRbacUsers: AsyncThunk<any, GetThunkArgs, {}> = createAsyncThunk(
  "getRbacUsers",
  async ({ name, filters }: GetThunkArgs) => {
    try {
      const response = await new GetHelpService().getHelpData(name, filters);
      return response; // Assuming response is an AxiosResponse and you want to return the data part
    } catch (error) {
      // Handle errors and reject with a value
      console.log("error ===", error);
      return error;
    }
  }
);

// export const getRbacUserById = createAsyncThunk(
//   "getRbacUserById",
//   async (filters:any) => {
//     const response = await new GetHelpService().getHelpData("findUserByAzID", filters);
//     return response;
//   }
// );

export const getRbacUserById: AsyncThunk<any, GetThunkArgs, {}> =
  createAsyncThunk(
    "getRbacUserById",
    async ({ name, filters }: GetThunkArgs) => {
      try {
        const response = await new GetHelpService().getHelpData(name, filters);
        if(response?.status === 200){
          store.dispatch(setPermissionData(response?.data?.Table2))
          const val :any =[]
          if(response?.data?.value.length === 0){
            purgeData();
            console.log("aaaaaaaaaaaaaaaaaa")
            window.location.replace(azureLoginUrl)
          }
        }
        return response; // Assuming response is an AxiosResponse and you want to return the data part
      } catch (error) {
        // Handle errors and reject with a valueS
        console.log("error ===", error);
        return error;
      }
    }
  );

  export const getGroupList: AsyncThunk<any, GetThunkArgs, {}> = createAsyncThunk(
    "getGroupList",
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


  export const getAllRbacUsers = createAsyncThunk(
    "getAllRbacUsers",
    async () => {
      try {
        const response = await new UserService().getAllRbacUsers();  
        return response?.data; 
      } 
      catch (error) {
        console.log("error ===", error);
        return error;
      }
    }
  );