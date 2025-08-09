import { useMsal } from '@azure/msal-react';
import React, { useEffect } from 'react'
import LoadingWidget from '../../components/shared-components/LoadingWidget';
import { loginRequest } from '../../authConfig';
import { BrowserAuthError } from '@azure/msal-browser';
import { message } from 'antd';

const RedirectToLogin = () => {
    const { instance } = useMsal();
    const activeAccount = instance.getActiveAccount();

    // const login = async () => {
    //     if (instance.getAllAccounts().length === 0) {
    //       try {
    //         await instance.loginRedirect(loginRequest);
    //         // Handle successful login
    //       } catch (error) {
    //         message.error("Error incounter")
    //         // Handle login errors
    //       }
    //     } else {
    //         message.warning("There is already an interaction in progress")
    //         console.log("Progress===");
            
    //       // There is already an interaction in progress
    //       // Handle accordingly or inform the user
    //     }
    //   };
      


    //   useEffect(() => {
    //     login();
    //  }, [])
      
      
    useEffect(() => {        
      if (!activeAccount) {
     instance.loginRedirect(loginRequest).catch((error) => console.log(error));
   }
   }, [instance])
    
  return (  
    <>
       {/* <LoadingWidget /> */}
    </>
  )
}

export default RedirectToLogin