import persistReducer from "redux-persist/es/persistReducer";
import storage from "redux-persist/lib/storage";
import { combineReducers, configureStore, getDefaultMiddleware } from '@reduxjs/toolkit';
import persistStore from "redux-persist/es/persistStore";
import modalReducer from "./slices/ModalSlice";
import vendorReducer from "./slices/VenodrSlice"
import laodingReducer from "./slices/LoadingSlice"
import contractReducer from "./slices/ContractSlice"
import dashboardReducer from "./slices/DashboardSlice"
import filterReducer from "./slices/FilterSlice"
import masterReducer from "./slices/MasterSlice"
import navigationReducer from "./slices/NavigationSlice"
import drawerReducer from "./slices/DrawerSlice"
import userReducer from "./slices/UserSlice"
import loginSignupReducer from "./slices/LoginSignupSlice"
import conversationReducer from "./slices/ConversationSlice"
import regionReducer from "./slices/RegionSlice"
import marketReducer from "./slices/MarketSlice"
import BreadCrumbReducer from "./slices/BreadCrumbSlice";
import FilterDrawerReducer from "./slices/FilterDrawerSlice";
// import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from "redux-persist";
import FilterChipsReducer from "./slices/FilterChipsSlice";
import SearchFilterReducer from "./slices/SearchFilterSlice";

const persistConfig = {
    key: 'root',
    storage: storage,
  }; 
  
  const reducers = combineReducers({
    modal: modalReducer,
    vendor: vendorReducer,
    loading: laodingReducer,
    contract: contractReducer,
    filter: filterReducer,
    master: masterReducer,
    dashboard: dashboardReducer,
    navigation: navigationReducer,
    drawer : drawerReducer,
    user: userReducer,
    loginSignup: loginSignupReducer,
    conversation : conversationReducer,
    region: regionReducer,
    market: marketReducer,
    BreadCrumb:BreadCrumbReducer,
    filterDrawer:FilterDrawerReducer,
    FilterChips:FilterChipsReducer,
    InputData:SearchFilterReducer
  });
  
  const _persistedReducer = persistReducer(persistConfig, reducers);
  
  export const store = configureStore({
    reducer: _persistedReducer,
    middleware: getDefaultMiddleware({
      // serializableCheck: {
      //   /* ignore persistance actions */
      //   ignoredActions: [
      //     FLUSH,
      //     REHYDRATE,
      //     PAUSE,
      //     PERSIST,
      //     PURGE,
      //     REGISTER
      //   ],
      // },
      serializableCheck: false,
    }),
  });   

  export const purgeData = async () => {
    await persistor.purge();
  };

  export const persistor = persistStore(store);