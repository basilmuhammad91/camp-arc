import React, { ReactNode } from "react";
import { useSelector } from "react-redux";

interface PermissionData {
  Scode: string;
  RightName: string;
  HasPermission: number |boolean;
}

interface PermissionWrapperProps {
    Scode: string;
    rightsName: string;
    children: ReactNode;
    permissionMessage?: ReactNode;
  }

const PermissionWrapper: React.FC<PermissionWrapperProps> = ({ Scode, rightsName, children, permissionMessage }) => {
  const permissionData: PermissionData[] = useSelector((state: any) => state.user.permissionData);
  const hasPermission: boolean = checkRightsPermission(permissionData, Scode, rightsName);

  return hasPermission ? <>{children}</> : <>{permissionMessage}</>;
};

const checkRightsPermission = (permissionData: PermissionData[], Scode: string, rightsName: string): boolean => {
  const mAccess: PermissionData[] = permissionData?.filter((x: PermissionData) => 
    x?.Scode === Scode && x?.RightName === rightsName && x?.HasPermission === true
  );

  return mAccess?.length > 0;
};

export default PermissionWrapper;
