import { createAsyncThunk } from "@reduxjs/toolkit";
import RegionService from "../../services/RegionService";
import { store } from "../store";
import { message } from "antd";
import GetHelpService from "../../services/GetHelpService";
import { setOpenDeleteModal } from "../slices/ModalSlice";

export const getAllRegions = createAsyncThunk(
    "getAllRegions",
    async () => {
      const response = await new GetHelpService().getHelpData("regionList", {});  
      return response;
    }
  );

  export const deleteRegionById = createAsyncThunk(
    "deleteRegionById",
    async (regionId: number) => {
      const response = await new RegionService().deleteRegion(regionId);  
      if(response?.status === 200){
        store.dispatch(getAllRegions())
        if(response?.data.Success == false)
        message.error("Delete operation not allowed. Contracts are associated with this entity")
      else
      store.dispatch(setOpenDeleteModal(true));
      console.log("Deleted Successfully.")
      }
      return response;
    }
  );