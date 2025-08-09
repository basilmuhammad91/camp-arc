// import React, { useEffect } from "react";
// import { Navigate, Route, Routes } from "react-router-dom";
// import LoadingWidget from "../../components/shared-components/LoadingWidget";
// import Dashboard from "../../pages/Dashboard/Dashboard";
// import TrackingList from "../../pages/TrackingList/TrackingList";
// import ContractView from "../../pages/ContractView/ContractView";
// import VendorManagement from "../../pages/VendorManagement/VendorManagement";
// import VendorDetails from "../../pages/VendorDetails/VendorDetails";
// import AddContractType from "../../pages/AddContractType/AddContractType";
// import ConversationPage from "../../pages/ConversationPage/ConversationPage";
// import AddUsers from "../../pages/AddUsers/AddUsers";

// import { AuthenticatedTemplate, UnauthenticatedTemplate, useMsal } from "@azure/msal-react";
// import { b2cPolicies, loginRequest, protectedResources } from "../../authConfig";
// import { EventType } from "@azure/msal-browser";
// import LoginPage from "../../pages/LoginPage/LoginPage";
// import { Button, message } from "antd";
// import { getPortalNavigation } from "../../redux/actions/NavigationAction";
// import { useAppDispatch } from "../../utils/ReduxUtils";
// import RedirectToLogin from "../../pages/LoginPage/RedirectToLogin";
// import Regions from "../../pages/Regions/Regions";
// import Markets from "../../pages/Markets/Markets";
// import { compareIssuingPolicy } from "../../utils/claimUtils";
// import ChatRoom from "../../pages/ConversationPage/components/ChatRoom";
// import Entity from '../../pages/AddEntity/Entity'
// import SigningIn from "../../pages/SigningIn/SigningIn"

// const Navigation = React.lazy(
//   () => import("../../pages/Navigation/Navigation")
// );

// const PublicRoutes = () => {
//   const { instance, accounts, inProgress } = useMsal();
//   const activeAccount = instance.getActiveAccount();
//   const dispatch = useAppDispatch();

//   useEffect(() => {
//     dispatch(getPortalNavigation());
// }, [])

//   return (
//     <>
//       <div>
//         <AuthenticatedTemplate>
//           {activeAccount && (
//             <>
//               <React.Suspense fallback={<LoadingWidget />}>
//                 <Navigation />
//               </React.Suspense>
//               <Routes>
//                 <Route path="/" element={<Dashboard />} />
//                 <Route path="/tracking_list" element={<TrackingList/>} />

//                 <Route path="/tracking_list/:id" element={<ContractView />} />

//                 <Route path="/vendor_management" element={<VendorManagement />} />
//                 <Route
//                   path="/vendor_management/:id"
//                   element={<VendorDetails />}
//                 />
//                 <Route path="/add_contract_type" element={<AddContractType />} />
//                 <Route path="/conversation/:id" element={<ConversationPage />}>
//                   <Route path=":threadId" element={<ChatRoom />} />
//                 </Route>
//                 <Route path="/add_users" element={<AddUsers />} />
//                 <Route path="/add_regions" element={<Regions />} />
//                 <Route path="/add_market" element={<Markets />} />
//                 <Route path="/add_entity" element={<Entity/>} />
//                 <Route path="/signing_in" element={<SigningIn />} />
//                 <Route path="*" element={<Navigate to="/" replace />} />
//               </Routes>
//             </>
//           )}
//         </AuthenticatedTemplate>
//         <UnauthenticatedTemplate>
//           <Routes>
//             <Route path="/" element={<RedirectToLogin />} />
//             <Route path="/login" element={<LoginPage />} />
//             {/* <Route path="/signing_in" element={<SigningIn />} /> */}
//             {/* <Route path="*" element={<Navigate to="/login" />} /> */}
//           </Routes>
//         </UnauthenticatedTemplate>
//       </div>
//     </>
//   );
// };

// export default PublicRoutes;

import { Navigate } from "react-router-dom";
import LoginPage from "../../pages/LoginPage/LoginPage";
import Layout2 from "../Layout/Layout2";
import SigningIn from "../../pages/SigningIn/SigningIn";
import SignUp from "../../pages/SignUp/SignUp";
import ForgetPassword from "../../pages/ForgetPassword/ForgetPassword";

export default function PublicRoutes() {
  // return {
  //   element: <Layout2 />,
  //   children: 
  //   [
  //     { path: "/", element: <LoginPage /> },
  //     { path: "/singupredirect", element: <SigningIn /> },
  //     { path: "*", element: <Navigate to="/" replace /> },
  //   ],
  // };
   return  [
      { path: "/login", element: <LoginPage /> },
      { path: "/singupredirect", element: <SigningIn /> },
      { path: "/signup", element: <SignUp /> },
      { path: "/forgetpassword", element: <ForgetPassword /> },
      { path: "*", element: <Navigate to="/login" replace /> },
    ]
  
}


// export function PublicRoutes2() {
//   return {
//     element: <Layout2 />,
//     children: 
//     [
//       { path: "/signup", element: <SignUp /> },
//       { path: "*", element:  <Navigate to="/" replace /> },
//     ],
//   };
// }
