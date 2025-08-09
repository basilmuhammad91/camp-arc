import { Outlet } from "react-router-dom";
import React, { useEffect } from "react";
import LoadingWidget from "../../components/shared-components/LoadingWidget";
import { useAppDispatch } from "../../utils/ReduxUtils";
import { getPortalNavigation } from "../../redux/actions/NavigationAction";
import { useSelector } from "react-redux";

const Navigation = React.lazy(
  () => import("../../pages/Navigation/Navigation")
);

export default function Layout() {
  // const dispatch = useAppDispatch();
  // const decodedToken = useSelector((state: any) => state.user.decodedToken);

  // useEffect(() => {
  //   const body = {
  //     "uid" : decodedToken?.sub
  //   }
  //   dispatch(getPortalNavigation(body));
  // }, []);
  return (
    <>
      <React.Suspense fallback={<LoadingWidget />}>
        <Navigation />
      </React.Suspense>
      <Outlet />
    </>
  );
}
