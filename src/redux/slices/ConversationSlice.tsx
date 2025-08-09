import { createSlice } from "@reduxjs/toolkit";
import { getAllReplies, getAllThreadsById, } from "../actions/ConversationActions";

const initialState = {
  allThreads: [],
  errorMessage: "",
  isLoading: false,
  isLoadingReply: false,
  isSuccess: false,
  selectedThread: {},
  allReplies: [],
  activeChat: 0,
};

export const ConversationSlice = createSlice({
  name: "conversation",
  initialState,
  reducers: {
    setSelectedThread: (state, action) => {
        state.selectedThread = action.payload;
    },
    setActiveChat: (state, action) => {
        state.activeChat = action.payload;
    },
    setAllThread: (state, action) => {
      state.allThreads = action.payload;
  },
    
  },
  extraReducers: (builder) => {

    // ------------ SEND REPLIES ------------
    // builder.addCase(sendReply.pending, (state, action) => {
    //     state.isLoading = true;
    //   });
    //   builder.addCase(sendReply.fulfilled, (state, action) => {
    //     state.isLoading = false;
    //     state.isSuccess = true;
    //   });
    //   builder.addCase(sendReply.rejected, (state, action) => {
    //     state.isLoading = false;
    //     state.isSuccess = false;
    //     state.errorMessage = action.payload as string;      
    //   });

    // ---------GET ALL THREADS---------
    builder.addCase(getAllThreadsById.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getAllThreadsById.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.allThreads = action.payload?.data?.value ?? null;
    });
    builder.addCase(getAllThreadsById.rejected, (state, action) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.errorMessage = action.payload as string;      
    });

    // --------GET ALL REPLIES-------
    builder.addCase(getAllReplies.pending, (state, action) => {
        state.isLoadingReply = true;
      });
      builder.addCase(getAllReplies.fulfilled, (state, action) => {
        state.isLoadingReply = false;
        state.isSuccess = true;
        state.allReplies = action.payload?.data?.value ?? null;
      });
      builder.addCase(getAllReplies.rejected, (state, action) => {
        state.isLoadingReply = false;
        state.isSuccess = false;
        state.errorMessage = action.payload as string;      
      });
  },
});

export const { setSelectedThread, setActiveChat,setAllThread } = ConversationSlice.actions;

export default ConversationSlice.reducer;
