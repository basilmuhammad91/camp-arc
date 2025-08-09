import { jwtDecode } from "jwt-decode";
import { setDecodedToken } from "../redux/slices/UserSlice";
import { useDispatch } from "react-redux";
import { azureLoginUrl, msalConfig, signUpUrl } from "../authConfig";
import { purgeData } from "../redux/store";
import { useAppDispatch } from "../utils/ReduxUtils";


const CheckAuth = () => {
  // debugger;
  // Check if a token exists in local storage
  // const dispatch = useDispatch();
  const dispatch = useAppDispatch();
  const url = window.location.href;
  const idTokenIndex = url.indexOf("id_token=");
  if (idTokenIndex !== -1) {
    const fragment = url.slice(idTokenIndex + "id_token=".length);
    const idToken = fragment.split("&")[0];
    if (idToken) {
      localStorage.setItem("token", idToken);
    }
    const decoded: any = jwtDecode(idToken);
    if (decoded) {
      dispatch(setDecodedToken(decoded)); 
    }
  }
  const token = localStorage.getItem("token");
  const persistData = localStorage.getItem("persist:root");
  
 
  if (token === null || persistData == null) {
      // window.location.href = azureLoginUrl;
      if(!persistData){
        localStorage.removeItem("token");
      }
      purgeData();
  }
    // Return true if the token exists, false otherwise
  return !!token;



  
};

export default CheckAuth;
