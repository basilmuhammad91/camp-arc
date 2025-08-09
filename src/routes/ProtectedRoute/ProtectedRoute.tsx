import { Outlet, Navigate } from "react-router-dom";
import CheckAuth from "../../auth/CheckAuth";
import React from "react";
import LoadingWidget from "../../components/shared-components/LoadingWidget";
// import Navigation from "../../pages/Navigation/Navigation";
const Navigation = React.lazy(
    () => import("../../pages/Navigation/Navigation")
  );
const ProtectedRoutes = () => {
  return CheckAuth() ? (
    <>
      <React.Suspense fallback={<LoadingWidget />}>
        <Navigation />
      </React.Suspense>
      <Outlet />
    </>
  ) : (
    <Navigate to="/login" />
  );
};

export default ProtectedRoutes;
