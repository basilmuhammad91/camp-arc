import { createSlice } from "@reduxjs/toolkit";
import { getMasterList } from "../actions/MasterActions";

// interface masterInitialStateType {
//   isLoading: boolean;
//   isSuccess: boolean;
//   masterListData: any[] | null;
//   errorMessage: string;
// }

const initialState = {
  loginState: false,
};

export const LoginSignupSlice = createSlice({
  name: "loginSignup",
  initialState,
  reducers: {
    setLoginState: (state, action) => {
        state.loginState = action.payload;
      },
  },
});

export const { setLoginState } = LoginSignupSlice.actions;

export default LoginSignupSlice.reducer;
