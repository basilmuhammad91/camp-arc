/*
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */

import { LogLevel } from "@azure/msal-browser";
import { API_BASE_URL, APP_BASE_URL } from "./constants/ApiConstant";

//  * Enter here the user flows and custom policies for your B2C application
//  * To learn more about user flows, visit: https://docs.microsoft.com/en-us/azure/active-directory-b2c/user-flow-overview
//  * To learn more about custom policies, visit: https://docs.microsoft.com/en-us/azure/active-directory-b2c/custom-policy-overview
//  */
export const b2cPolicies = {
    names: {
        signUpSignIn: 'B2C_1_signupsignin1',
        forgotPassword: 'B2C_1_passwordreset',
        editProfile: 'B2C_1_edit_profile_v2',
    },
    authorities: {
        signUpSignIn: {
            authority: 'https://portalcamparcdev.b2clogin.com/portalcamparcdev.onmicrosoft.com/B2C_1_signupsignin1',
        },
        forgotPassword: {
            //authority: 'https://portalcamparcdev.b2clogin.com/portalcamparcdev.onmicrosoft.com/B2C_1_passwordreset',
            authority: 'https://portalcamparcdev.b2clogin.com/portalcamparcdev.onmicrosoft.com/oauth2/v2.0/authorize?p=B2C_1_passwordreset&client_id=af27a371-732b-437f-aba4-0a343e391c45&nonce=defaultNonce&redirect_uri=http%3A%2F%2Flocalhost%3A3000&scope=openid&response_type=id_token&prompt=login',
        },
        editProfile: {
            authority: 'https://fabrikamb2c.b2clogin.com/fabrikamb2c.onmicrosoft.com/b2c_1_edit_profile_v2',
        },
    },
    authorityDomain: 'portalcamparcdev.b2clogin.com',
};


/**
 * Configuration object to be passed to MSAL instance on creation. 
 * For a full list of MSAL.js configuration parameters, visit:
 * https://github.com/AzureAD/microsoft-authentication-library-for-js/blob/dev/lib/msal-browser/docs/configuration.md 
 */
export const msalConfig = {
    auth: {
        clientId: 'af27a371-732b-437f-aba4-0a343e391c45', // This is the ONLY mandatory field that you need to supply.
        authority: b2cPolicies.authorities.signUpSignIn.authority, // Choose SUSI as your default authority.
        knownAuthorities: [b2cPolicies.authorityDomain], // Mark your B2C tenant's domain as trusted.

        // redirectUri: 'http://localhost:3000/',
        redirectUri:APP_BASE_URL,
        // redirectUri:API_BASE_URL,
        // redirectUri: 'https://arccampdev.azurewebsites.net/', // You must register this URI on Azure Portal/App Registration. Defaults to window.location.origin

        postLogoutRedirectUri: '/login', // Indicates the page to navigate after logout.
        // postLogoutRedirectUri: '/', // Indicates the page to navigate after logout.
        navigateToLoginRequestUrl: false, // If "true", will navigate back to the original request location before processing the auth code response.
    },
    cache: {
        cacheLocation: 'sessionStorage', // Configures cache location. "sessionStorage" is more secure, but "localStorage" gives you SSO between tabs.
        storeAuthStateInCookie: false, // Set this to "true" if you are having issues on IE11 or Edge
    },
    system: {
        loggerOptions: {
            loggerCallback: (level, message, containsPii) => {
                if (containsPii) {
                    return;
                }
                switch (level) {
                    case LogLevel.Error:
                        console.error(message);
                        return;
                    case LogLevel.Info:
                        console.info(message);
                        return;
                    case LogLevel.Verbose:
                        console.debug(message);
                        return;
                    case LogLevel.Warning:
                        console.warn(message);
                        return;
                    default:
                        return;
                }
            },
        },
    },
};

/**
 * Add here the endpoints and scopes when obtaining an access token for protected web APIs. For more information, see:
 * https://github.com/AzureAD/microsoft-authentication-library-for-js/blob/dev/lib/msal-browser/docs/resources-and-scopes.md
 */
export const protectedResources = {
    apiTodoList: {
        // endpoint: 'http://localhost:5000/api/todolist',
        scopes: {
            read: ['https://portalcamparcdev.onmicrosoft.com/camparc-api/tasks.read'],
            write: ['https://portalcamparcdev.onmicrosoft.com/camparc-api/tasks.write'],
        },
    },
};

/**
 * Scopes you add here will be prompted for user consent during sign-in.
 * By default, MSAL.js will add OIDC scopes (openid, profile, email) to any login request.
 * For more information about OIDC scopes, visit: 
 * https://docs.microsoft.com/en-us/azure/active-directory/develop/v2-permissions-and-consent#openid-connect-scopes
 */
export const loginRequest = {
    scopes: [...protectedResources.apiTodoList.scopes.read, ...protectedResources.apiTodoList.scopes.write],
    // scopes: ["tasks.read"],
};

export const azureLoginUrl = `https://portalcamparcdev.b2clogin.com/portalcamparcdev.onmicrosoft.com/oauth2/v2.0/authorize?p=${b2cPolicies.names.signUpSignIn}&client_id=${msalConfig.auth.clientId}&nonce=defaultNonce&redirect_uri=${msalConfig.auth.redirectUri}login&scope=openid&response_type=id_token&prompt=login`;
export const azureForgetPasswordUrl = `https://portalcamparcdev.b2clogin.com/portalcamparcdev.onmicrosoft.com/oauth2/v2.0/authorize?p=${b2cPolicies.names.forgotPassword}&client_id=${msalConfig.auth.clientId}&redirect_uri=${msalConfig.auth.redirectUri}forgetpassword&scope=openid&response_type=id_token&prompt=login`;
export const signUpUrl = `${msalConfig.auth.redirectUri}singup`;
export const loginUrl = `${msalConfig.auth.redirectUri}login`;