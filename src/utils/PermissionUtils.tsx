import { useSelector } from "react-redux";

export const CheckRightsPermission = (Scode: string, rightsName: string) => {
  const permissionData = useSelector((state: any) => state.user.permissionData);
  var mAccess = permissionData?.filter(function (x: any) {
    return (
      x.Scode === Scode && x.RightName === rightsName && x.HasPermission === 1
    );
  });

  if (mAccess.length > 0) return true;
  else return false;
};
