import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";

import { BrowserRouter as Router } from "react-router-dom";

import { Provider } from "react-redux";
import { persistor, store } from "./redux/store";
import { PersistGate } from "redux-persist/integration/react";

import { EventType, PublicClientApplication } from "@azure/msal-browser";
import { loginRequest, msalConfig } from "./authConfig";
import { ConfigProvider, message } from "antd";

const msalInstance = new PublicClientApplication(msalConfig);

const initializeMsal = async () => {
  try {
    await msalInstance.initialize();
  } catch (error) {
    console.error("MSAL initialization failed:", error);
  }
};

const handleAuthenticationEvents = () => {
  msalInstance.addEventCallback((event: any) => {
    if (
      (event.eventType === EventType.LOGIN_SUCCESS ||
        event.eventType === EventType.ACQUIRE_TOKEN_SUCCESS ||
        event.eventType === EventType.SSO_SILENT_SUCCESS) &&
      event.payload.account
    ) {
      msalInstance.setActiveAccount(event.payload.account);
    }
    // Add handling for login failure
    if (event.eventType === EventType.LOGIN_FAILURE) {
      console.error("Login failed:", event.error);
      // Clear any existing user data and trigger a new login
      msalInstance.logoutRedirect();
      msalInstance.loginRedirect();
    }
  });
};

const AppRoot = () => {
  const [isMsalInitialized, setIsMsalInitialized] = useState(false);

  useEffect(() => {
    const initializeApp = async () => {
      await initializeMsal();
      handleAuthenticationEvents();
      setIsMsalInitialized(true);
    };

    initializeApp();
  }, []);

  return isMsalInitialized ? (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        {/* <Router> */}
        <ConfigProvider
          theme={{
            token: {
              fontFamily:"Montserrat"
            },
          }}
        >
          <App instance={msalInstance} />
        </ConfigProvider>
        {/* </Router> */}
      </PersistGate>
    </Provider>
  ) : null;
};

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(<AppRoot />);

reportWebVitals();

// import React from "react";
// import ReactDOM from "react-dom/client";
// import "./index.css";
// import App from "./App";
// import reportWebVitals from "./reportWebVitals";

// import { BrowserRouter as Router } from "react-router-dom";

// import { Provider } from "react-redux";
// import { persistor, store } from "./redux/store";
// import { PersistGate } from "redux-persist/integration/react";

// import { EventType, PublicClientApplication } from "@azure/msal-browser";
// import { loginRequest, msalConfig } from "./authConfig";

//  /**
// * MSAL should be instantiated outside of the component tree to prevent it from being re-instantiated on re-renders.
// * For more, visit: https://github.com/AzureAD/microsoft-authentication-library-for-js/blob/dev/lib/msal-react/docs/getting-started.md
// */
// const msalInstance = new PublicClientApplication(msalConfig);

// // Default to using the first account if no account is active on page load
// if (!msalInstance.getActiveAccount() && msalInstance.getAllAccounts().length > 0) {
//     // Account selection logic is app dependent. Adjust as needed for different use cases.
//     msalInstance.setActiveAccount(msalInstance.getAllAccounts()[0]);
// }

// msalInstance.initialize().then(() => {
//   msalInstance.addEventCallback((event: any) => {
//     if (
//       (event.eventType === EventType.LOGIN_SUCCESS ||
//         event.eventType === EventType.ACQUIRE_TOKEN_SUCCESS ||
//         event.eventType === EventType.SSO_SILENT_SUCCESS) &&
//       event.payload.account
//     ) {
//       msalInstance.setActiveAccount(event.payload.account);
//     }
//      // Add handling for login failure
//      if (event.eventType === EventType.LOGIN_FAILURE) {
//       console.error('Login failed:', event.error);
//       // Clear any existing user data and trigger a new login
//       msalInstance.logoutRedirect();
//       msalInstance.loginRedirect();
//     }
//   });
// });

// const root = ReactDOM.createRoot(
//   document.getElementById("root") as HTMLElement
// );
// root.render(
//   // <React.StrictMode>
//     <Provider store={store}>
//       <PersistGate  persistor={persistor}>
//         <Router>
//           <App instance={msalInstance} />
//         </Router>
//       </PersistGate>
//     </Provider>
//   // </React.StrictMode>
// );

// // If you want to start measuring performance in your app, pass a function
// // to log results (for example: reportWebVitals(console.log))
// // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
