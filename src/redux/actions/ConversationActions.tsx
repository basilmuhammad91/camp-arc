import { AsyncThunk, createAsyncThunk } from "@reduxjs/toolkit";
import ConversationService from "../../services/ConversationService";
import { message } from "antd";
import { store } from "../store";
import { useSelector } from "react-redux";
import GetHelpService from "../../services/GetHelpService";

interface GetThunkArgs {
  name: string;
  filters: any;
}



export const getAllThreadsById: AsyncThunk<any, GetThunkArgs, {}> = createAsyncThunk(
  "getAllThreadsById",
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

export const getAllReplies: AsyncThunk<any, GetThunkArgs, {}> = createAsyncThunk(
  "getAllReplies",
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

