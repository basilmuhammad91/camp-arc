import  { useEffect } from "react";
import LoadingWidget from "../../components/shared-components/LoadingWidget";
import { azureLoginUrl } from "../../authConfig";
import UserService from "../../services/UserService";
import { purgeData } from "../../redux/store";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { setDecodedToken } from "../../redux/slices/UserSlice";
import { useDispatch } from "react-redux";

const SigningIn = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const decodedToken = useSelector((state: any) => state.user.decodedToken); 

  const saveTokenId = async (email: string|undefined, id: string|undefined) => {
    const body ={
      "email" : email,
      "objectid" : id
    }
    const data = await new UserService().createNewUserAccount(body);
    if (data?.status === 200) {
     
      navigate("/");
    }
  };

  // useEffect(() => {
  //   debugger;
  //   if(decodedToken){
  //     saveTokenId(decodedToken?.email, decodedToken?.sub);
  //   }else{
  //     window.location.href = azureLoginUrl;
  //     purgeData();
  //   }
  // }, [decodedToken]);

  useEffect(() => {
    // debugger;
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
        saveTokenId(decodedToken?.email, decodedToken?.sub);
      }
    }
  }, [])
  

  return (
    <>
       <LoadingWidget />
    </>
  );
};

export default SigningIn;
