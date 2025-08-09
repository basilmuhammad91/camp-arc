import { Navigate } from "react-router-dom";
import Layout from "../Layout/Layout";
import Dashboard from "../../pages/Dashboard/Dashboard";
import TrackingList from "../../pages/TrackingList/TrackingList";
import ContractView from "../../pages/ContractView/ContractView";
import VendorManagement from "../../pages/VendorManagement/VendorManagement";
import AddContractType from "../../pages/AddContractType/AddContractType";
import ConversationPage from "../../pages/ConversationPage/ConversationPage";
import ChatRoom from "../../pages/ConversationPage/components/ChatRoom";
import AddUsers from "../../pages/AddUsers/AddUsers";
import Regions from "../../pages/Regions/Regions";
import Markets from "../../pages/Markets/Markets";
import Entity from "../../pages/AddEntity/Entity";
import SignUp from "../../pages/SignUp/SignUp";
import VendorDetails from "../../pages/VendorDetails/VendorDetails";
// import Layout from "../Layout";
// const Dashboard = lazy(
//   () => import("../../components/Dashboard")
// );
// const Settings = lazy(
//   () => import("../../components/Settings")
// );

export default function privateRoutes() {
  return {
    element: <Layout />,
    children: [
      { path: "/", element: <Dashboard /> },
      { path: "/tracking_list", element: <TrackingList /> },
      { path: "/tracking_list/:id", element: <ContractView /> },
      { path: "/vendor_management", element: <VendorManagement /> },
      { path: "/vendor_management/:id", element: <VendorDetails /> },      
      { path: "/add_contract_type", element: <AddContractType /> },
      {
        path: "/conversation/:id",
        element: <ConversationPage />,
        children: [
            { path: ":threadId", element: <ChatRoom /> },
          ],
      },
      { path: "/add_users", element: <AddUsers /> },
      { path: "/add_regions", element: <Regions /> },
      { path: "/add_market", element: <Markets /> },
      { path: "/add_entity", element: <Entity /> },
      // { path: "/signup", element: <SignUp /> },

      { path: "*", element: <Navigate to="/" replace /> },
    ],
  };
}
