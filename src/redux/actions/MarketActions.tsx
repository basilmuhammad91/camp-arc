import { createAsyncThunk } from "@reduxjs/toolkit";
import MarketService from "../../services/MarketService";
import GetHelpService from "../../services/GetHelpService";
import { store } from "../store";
import { message } from "antd";
import { setOpenDeleteModal } from "../slices/ModalSlice";

export const getAllMarkets = createAsyncThunk(
    "getAllMarkets",
    async () => {
      const response = await new GetHelpService().getHelpData("marketList", {});  
      return response;
    }
  );

  export const deleteMarketById = createAsyncThunk(

    "deleteMarketById",
    async (marketId: number) => {
      const response = await new MarketService().deleteMarket(marketId);  
      // debugger;  
      if(response?.status === 200){
        store.dispatch(getAllMarkets())
        if(response?.data.Success == false)
          message.error("Delete operation not allowed. Contracts are associated with this entity")
        else
        // message.success("Deleted Successfully.")
        store.dispatch(setOpenDeleteModal(true));
      console.log("Deleted Successfully.")
      }
      return response;
    }
  );