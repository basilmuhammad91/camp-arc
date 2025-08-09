import { createSlice } from "@reduxjs/toolkit";



const initialState ={
    openModal: false,
    openSuccessModal: false,
    openErrorModal: false,
    openAddContractModal:false,
    openEditVendorModal: false,
    openEditCOIModal: false,
    openCreateCOIModal: false,
    openUserAddEditModal: false,
    openInternetErrorModal: false,
    openCreateThreadModal: false,
    openSendMessageModal: false,
    openConfirmModal: false,
    openDeleteModal:false,
}

export const modalSlice = createSlice({
    name:"modal",
    initialState,
    reducers:{
        setOpenModal:(state, action)=>{
            state.openModal = action.payload ;
        },
        setOpenSuccessModal:(state, action)=>{
            state.openSuccessModal = action.payload ;
        },
        setOpenAddContractModal:(state, action)=>{
            state.openAddContractModal = action.payload ;
        },
        setOpenEditVendorModal:(state, action)=>{
            state.openEditVendorModal = action.payload ;
        },
        setOpenEditCOIModal:(state, action)=>{
            state.openEditCOIModal = action.payload ;
        },
        setOpenErrorModal:(state, action)=>{
            state.openErrorModal = action.payload ;
        },
        setOpenCreateCOIModal:(state, action)=>{
            state.openCreateCOIModal = action.payload ;
        },
        setOpenUserAddEditModal:(state, action)=>{
            state.openUserAddEditModal = action.payload ;
        },
        setOpenInternetErrorModal:(state, action)=>{
            state.openInternetErrorModal = action.payload ;
        },
        setOpenCreateThreadModal:(state, action)=>{
            state.openCreateThreadModal = action.payload ;
        },
        setOpenSendMessageModal:(state, action)=>{
            state.openSendMessageModal = action.payload ;
        },
        setOpenConfirmModal:(state, action)=>{
            state.openConfirmModal = action.payload ;
        },
        setOpenDeleteModal:(state, action)=>{
            state.openDeleteModal = action.payload ;
        },
    }
})

export const  {
    setOpenModal,
    setOpenSuccessModal,
    setOpenAddContractModal,
    setOpenEditVendorModal,
    setOpenEditCOIModal,
    setOpenErrorModal,
    setOpenCreateCOIModal,
    setOpenUserAddEditModal,
    setOpenInternetErrorModal,
    setOpenCreateThreadModal,
    setOpenSendMessageModal,
    setOpenConfirmModal,
    setOpenDeleteModal
} = modalSlice.actions

export default modalSlice.reducer
