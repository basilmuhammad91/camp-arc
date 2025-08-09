import { createSlice } from "@reduxjs/toolkit";
import { getAllRbacUsers, getGroupList, getRbacUserById, getRbacUsers } from "../actions/UserActions";

interface userInitialStateType {
  userAction: string | null;
  selectedUser: {} | null;
  isSuccess: boolean;
  isLoading: boolean;
  allRbacUsers: {}[] | null;
  rbacUserData: {} | null;
  decodedToken: {} | null;
  GroupList: {}[] | null;
  GetUsers:{}[] | null;
  permissionData: {}[] | null;
}
const initialState: userInitialStateType = {
  userAction: null,
  selectedUser: {},
  isSuccess: false,
  isLoading:false,
  allRbacUsers: [],
  rbacUserData: {},
  decodedToken: {},
  GroupList:[],
  GetUsers:[],
  permissionData: []
};

export const UserSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserAction: (state, action) => {
      state.userAction = action.payload;
    },
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },
    setAllRbacUsers: (state, action) => {
      state.allRbacUsers = action.payload;
    },
    setDecodedToken: (state, action) => {
      state.decodedToken = action.payload;
    },
    setPermissionData: (state, action) => {
      state.permissionData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getRbacUsers.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getRbacUsers.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.allRbacUsers = action.payload?.data?.value ?? null;
    });
    builder.addCase(getRbacUsers.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
    });

    //---------GET RBAC USER BY ID--------------------------
    builder.addCase(getRbacUserById.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getRbacUserById.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.rbacUserData = action.payload?.data?.value[0] ?? null;
    });
    builder.addCase(getRbacUserById.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = false;
    });

    //Get Group List//
    builder.addCase(getGroupList.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getGroupList.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.GroupList = action.payload?.data?.value ?? null;
    });
    builder.addCase(getGroupList.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
     
    });

    builder.addCase(getAllRbacUsers.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getAllRbacUsers.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.GetUsers = action.payload?.value ?? null;
    });
    builder.addCase(getAllRbacUsers.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
     
    });


    // builder.addCase(getAllRbacUsers.pending, (state, action) => {
    //   state.isLoading = true;
    // });
    // builder.addCase(getAllRbacUsers.fulfilled, (state, action) => {
    //   state.isLoading = false;
    //   state.isSuccess = true;
    //   state.GetUsers = action.payload?.data?.value ?? null;
    // });
    // builder.addCase(getAllRbacUsers.rejected, (state, action) => {
    //   state.isLoading = false;
    //   state.isSuccess = true;
     
    // });
  },

});

export const { setUserAction, setSelectedUser, setAllRbacUsers, setDecodedToken, setPermissionData } = UserSlice.actions;

export default UserSlice.reducer;
