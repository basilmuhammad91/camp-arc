import React, { useEffect } from "react";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  RouterProvider,
  Routes,
  createBrowserRouter,
  useNavigate,
} from "react-router-dom";
import "./App.css";
import ErrorModal from "./components/ErrorModal";
import { useAppDispatch } from "./utils/ReduxUtils";
import {
  setOpenErrorModal,
  setOpenInternetErrorModal,
} from "./redux/slices/ModalSlice";
import { useSelector } from "react-redux";
import PublicRoutes from "./routes/PublicRoutes/PublicRoutes";
import { PublicClientApplication } from "@azure/msal-browser";
import { MsalProvider, useIsAuthenticated, useMsal } from "@azure/msal-react";
import checkAuth from "./auth/CheckAuth";
import privateRoutes from "./routes/PrivateRoutes/PrivateRoutes";
import LoginPage from "./pages/LoginPage/LoginPage";
import { azureForgetPasswordUrl } from "./authConfig";
import ProtectedRoutes from "./routes/ProtectedRoute/ProtectedRoute";
import Dashboard from "./pages/Dashboard/Dashboard";
import TrackingList from "./pages/TrackingList/TrackingList";
import SigningIn from "./pages/SigningIn/SigningIn";
import ForgetPassword from "./pages/ForgetPassword/ForgetPassword";
import SignUp from "./pages/SignUp/SignUp";
import { CheckPermission } from "./auth/CheckPermission";
import VendorManagement from "./pages/VendorManagement/VendorManagement";
// import Navigation from "./pages/Navigation/Navigation";
import LoadingWidget from "./components/shared-components/LoadingWidget";
import ContractView from "./pages/ContractView/ContractView";
import VendorDetails from "./pages/VendorDetails/VendorDetails";
import AddContractType from "./pages/AddContractType/AddContractType";
import ConversationPage from "./pages/ConversationPage/ConversationPage";
import ChatRoom from "./pages/ConversationPage/components/ChatRoom";
import AddUsers from "./pages/AddUsers/AddUsers";
import Regions from "./pages/Regions/Regions";
import Markets from "./pages/Markets/Markets";
import Entity from "./pages/AddEntity/Entity";

interface AppProps {
  instance: PublicClientApplication; // Replace 'PublicClientApplication' with the actual type of msalInstance
}

const App: React.FC<AppProps> = ({ instance }) => {
  const { inProgress, accounts } = useMsal();
  // const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const openErrorModal = useSelector(
    (state: any) => state.modal.openErrorModal
  );
  const navigationList  = useSelector((state: any) => state?.navigation.navigationList);
  const loginState = useSelector((state: any) => state.loginSignup.loginState);
  const openInternetErrorModal = useSelector(
    (state: any) => state.modal.openInternetErrorModal
  );
  const goBack = () => {
    // navigate("/");
    window.location.href = "/";
    dispatch(setOpenErrorModal(false));
  };
  const goCheck = () => {
    dispatch(setOpenInternetErrorModal(false));
    window.location.reload();
  };

  const [isOnline, setIsOnline] = React.useState(navigator.onLine);

  useEffect(() => {
    // Add event listeners to update the online status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Clean up the event listeners when the component unmounts
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    if (window.location.hash.indexOf("AADB2C90118") >= 0) {
      window.location.href = getResetPasswordURL();
      //window.location.replace(b2cPolicies.authorities.forgotPassword.authority);
    }
  }, []);

  function getResetPasswordURL() {
    return azureForgetPasswordUrl;
  }

  // console.debug("activeAccount==", inProgress, accounts);
  useEffect(() => {
    if (isOnline === false) {
      dispatch(setOpenInternetErrorModal(true));
    } else if (isOnline === true) {
      dispatch(setOpenInternetErrorModal(false));
    }
  }, [isOnline]);

  const router = createBrowserRouter([
    checkAuth() ? privateRoutes() : {},
    ...PublicRoutes()
  ]);

  // useEffect(() => {
  //   debugger;
  //   const url = window.location.href;
  //     const idTokenIndex = url.indexOf("id_token=");
  //     if (idTokenIndex !== -1) {
  //       const fragment = url.slice(idTokenIndex + "id_token=".length);
  //       const idToken = fragment.split("&")[0];
  //       console.log("idToken:", idToken);
  //       if(idToken){
  //         localStorage.setItem("token", idToken);
  //       }
  //     }
  // }, [])
  

  return (
    <>
      <ErrorModal
        status="error"
        onClickFun={goCheck}
        title={`Net disconnected, Please check your internet.`}
        openState={openInternetErrorModal}
        btnName="Refresh"
      />
      <ErrorModal
        status={"500"}
        onClickFun={goBack}
        title={"Oops! Please contact your service provider."}
        subTitle="Internal Server Error"
        openState={openErrorModal}
      />
      <div className="App">
          {/* <RouterProvider router={router} /> */}
        <Router>
          <Routes>
            <Route element={<ProtectedRoutes />}>
                <Route element={<Dashboard/>} path="/" />
                <Route path="/tracking_list" element={CheckPermission("/tracking_list") ? <TrackingList/> : <Navigate to="/" replace />} />
                <Route path="/tracking_list/:id" element={CheckPermission("/tracking_list") ? <ContractView/> : <Navigate to="/" replace />} />
                <Route path="/conversation/:id" element={CheckPermission("/tracking_list") ? <ConversationPage/> : <Navigate to="/" replace />} >
                  <Route path=":threadId" element={<ChatRoom />} />
                </Route>
                <Route path="/vendor_management" element={CheckPermission("/vendor_management") ? <VendorManagement/> : <Navigate to="/" replace />} />
                <Route path="/vendor_management/:id" element={CheckPermission("/vendor_management") ? <VendorDetails/> : <Navigate to="/" replace />} />
                <Route path="/add_contract_type" element={CheckPermission("/add_contract_type") ? <AddContractType/> : <Navigate to="/" replace />} />
                <Route path="/add_users" element={CheckPermission("/add_users") ? <AddUsers/> : <Navigate to="/" replace />} />
                <Route path="/add_regions" element={CheckPermission("/add_regions") ? <Regions/> : <Navigate to="/" replace />} />
                <Route path="/add_market" element={CheckPermission("/add_market") ? <Markets/> : <Navigate to="/" replace />} />
                <Route path="/add_entity" element={CheckPermission("/add_entity") ? <Entity/> : <Navigate to="/" replace />} />
            </Route>
            <Route element={<LoginPage/>} path="/login"/>
            <Route element={<SigningIn/>} path="/singupredirect"/>
            <Route element={<SignUp/>} path="/signup"/>
            <Route element={<ForgetPassword/>} path="/forgetpassword"/>
            <Route element={<Navigate to="/login" replace />} path="*"/>
          </Routes>
        </Router>
      </div>
    </>
  );
};

export default App;
