import React, { useEffect } from 'react'
import LoadingWidget from '../../components/shared-components/LoadingWidget';
import { useNavigate } from 'react-router-dom';
import { purgeData } from '../../redux/store';
import { azureLoginUrl } from '../../authConfig';

const ForgetPassword = () => {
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
}

export default ForgetPassword