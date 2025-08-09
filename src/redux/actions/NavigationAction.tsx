import { createAsyncThunk } from "@reduxjs/toolkit";
import NavigationService from "../../services/NavigationService";

export const getPortalNavigation = createAsyncThunk(
    "getPortalNavigation",
    async (body: {uid: string | null}) => {
      const response = await new NavigationService().getNavigations(body);  
      return response;
    }
  );