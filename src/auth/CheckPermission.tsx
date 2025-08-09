import { useSelector } from "react-redux"

export const CheckPermission =(routePath: string)=>{
const navigationList  = useSelector((state: any) => state?.navigation.navigationList);
const checkingResult = navigationList?.some((item: any) => item.Target === routePath);
console.log("Checking===", checkingResult);
return checkingResult;

}