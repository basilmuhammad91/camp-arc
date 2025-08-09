import { useDispatch } from "react-redux";
import { store } from "../redux/store";

export const reduxState = store.getState();

export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();