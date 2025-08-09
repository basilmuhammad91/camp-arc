import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    filterChip: "All",
    filteredData: [],
    filterUserData:[],
}

export const FilterSlice = createSlice({
    name:"filter",
    initialState,
    reducers:{
        setFilterChipValue:(state, action)=>{
            state.filterChip = action.payload ;
        },
        setfilterUserData:(state, action)=>{
            state.filterUserData = action.payload ;
        },
        setFilteredData:(state, action)=>{
            state.filteredData = action.payload ;
        },
    }
})

export const  {
    setFilterChipValue,
    setFilteredData,
    setfilterUserData
} = FilterSlice.actions

export default FilterSlice.reducer
