import { useEffect } from "react";
import LoadingWidget from "../../components/shared-components/LoadingWidget";
import { useNavigate } from "react-router-dom";
import { azureLoginUrl } from "../../authConfig";
import { purgeData } from "../../redux/store";

const LoginPage = () => {
  const navigate = useNavigate();
  useEffect(() => {
    // debugger;
    if (localStorage.getItem("token")) {
      navigate("/");
    } else {
      window.location.href = azureLoginUrl;
      purgeData();
    }
  }, []);

  return (
    <>
      <LoadingWidget />
    </>
  );
};

export default LoginPage;