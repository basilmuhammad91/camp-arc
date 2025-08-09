import { AsyncThunk, createAsyncThunk } from "@reduxjs/toolkit";
import ContractService from "../../services/ContractService";
import { store } from "../store";
import { getVendorDetail } from "./VendorActions";
import { getMasterList } from "./MasterActions";
import GetHelpService from "../../services/GetHelpService";
import { setLoading } from "../slices/LoadingSlice";
import { message } from "antd";
import DocumentService from "../../services/DocumentService";
import { setContractDocuments } from "../slices/ContractSlice";
import { setOpenDeleteModal } from "../slices/ModalSlice";
interface GetContractTypeThunkArgs {
  name: string;
  filters: any;
}

// export const getContractTypeList = createAsyncThunk(
//     "getContractTypeList",
//     async (name: string, filters: {}) => {
//       const response = await new GetHelpService().getHelpData(name, filters);  
//       return response;
//     }
//   );

  export const getContractTypeList: AsyncThunk<any, GetContractTypeThunkArgs, {}> = createAsyncThunk(
    "getContractTypeList",
    async ({ name, filters }: GetContractTypeThunkArgs) => {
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

  export const getContractTrackingList: AsyncThunk<any, GetContractTypeThunkArgs, {}> = createAsyncThunk(
    "getContractTrackingList",
    async ({ name, filters }: GetContractTypeThunkArgs) => {
      store.dispatch(setLoading(true));
      try {
        const response = await new GetHelpService().getHelpData(name, filters);
        if(response?.status === 200){
          store.dispatch(setLoading(false));
        }
        return response; 
      } 
      catch (error) {
        console.log("error ===", error);
        return error;
      }
    }
  );

  export const getSingleContractRecord = createAsyncThunk(
    "getSingleContractRecord",
    async (contractId: string | null) => {
      const response = await new ContractService().getSingleContractRecord(contractId);
      if(response?.status === 200){
        const vendorId = response?.data?.vendorID
        const idObjects = {"vendorId": vendorId, "contractId" : contractId}
        store.dispatch(getContractsDocument(idObjects));
        // store.dispatch(getVendorDetail(vendorID));
        // store.dispatch(getMasterList({name: "entityMasterDrp", filters: {}}));
        // store.dispatch(getContractTrackingList());
      }
      // console.debug("Contract===", response)
      return response;
    }
  );

  export const getContractsDocument = createAsyncThunk(
    "getContractsDocument",
    async (idObject: {[key:string] : any} | null) => {
      const body = {
        foldername: `vendor-${idObject?.vendorId}/contract-${idObject?.contractId}`,
      };
      const response = await new DocumentService().getDocuments(body);
      if(response?.status === 200){
        store.dispatch(setContractDocuments(response?.data))
      }
      return response;
    }
  );    

  export const getcntractByid: AsyncThunk<any, GetContractTypeThunkArgs, {}> = createAsyncThunk(
    "getContractTypeList",
    async ({ name, filters }: GetContractTypeThunkArgs) => {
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

  export const deleteContractById = createAsyncThunk(
    "deleteContractByID",
    async (contractId: number) => {
      try {
        console.log("Deleting contract...");
        const response = await new ContractService().deleteContract(contractId);
  
        if (response?.status === 200) {
          console.log("Contract deleted successfully");
          store.dispatch(getContractTypeList({ name: "contractTypeList", filters: {} }));
          if(response?.data.Success == false)
          message.error("Delete operation not allowed. Contracts are associated with this entity")
        else
        console.log("deleted")
        store.dispatch(setOpenDeleteModal(true));
          // message.success("Record Deleted Successfully.");
        }
  
        return response;
      } catch (error) {
        console.error("Error deleting contract:", error);
        return error;
      }
    }
  );
  


  export const getSingleContract = createAsyncThunk(
    "getSingleContract",
    async (contractId: string | null) => {
      const response = await new ContractService().getSingleContrat(contractId);
    
      return response;
    }
  );
  


  export const fieldsByContractType: AsyncThunk<any, GetContractTypeThunkArgs, {}> = createAsyncThunk(
    "fieldsByContractType",
    async ({ name, filters }: GetContractTypeThunkArgs) => {
      store.dispatch(setLoading(true));
      try {
        const response = await new GetHelpService().getHelpData(name, filters);
        if(response?.status === 200){
          store.dispatch(setLoading(false));
        }
        return response; 
      } 
      catch (error) {
        console.log("error ===", error);
        return error;
      }
    }
  );
