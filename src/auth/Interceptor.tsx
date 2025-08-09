import axios, { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { TOKEN_PAYLOAD_KEY } from '../constants/ApiConstant';
import { message, notification } from 'antd';
import { useAppDispatch } from '../utils/ReduxUtils';
import { setOpenErrorModal, setOpenInternetErrorModal } from '../redux/slices/ModalSlice';
import { store } from '../redux/store';

// Create an Axios instance with a base URL
const apiInstance = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL, // Replace with your API base URL
//   timeout: 10000
});




// Request interceptor
apiInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // You can modify the request config here (e.g., add headers)
    // config.headers['Authorization'] = 'Bearer ' + yourToken;
    const jwtToken = localStorage.getItem("AUTH_TOKEN");

    if (jwtToken) {
      config.headers[TOKEN_PAYLOAD_KEY] = `Bearer ${jwtToken}`;
    }

    // Allow certain endpoints without a token
    const allowedEndpoints = [
      'Vendor',
    ];

    if (allowedEndpoints.some(endpoint => config.url?.includes(endpoint))) {
      return config;
    }

    // Redirect to login if token is missing
    // if (!jwtToken && !config.headers[PUBLIC_REQUEST_KEY]) {
        
    //   navigate(LOGIN_ROUTE);
    //   window.location.reload();
    // }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    // You can modify the response data here
    console.debug("Response Data ===", response);
    return response;
  },
  (error) => {
    // You can handle errors here
    console.debug("Res : "+error.response);
	let notificationParam = {
		message: '',
        description: ''
	}
	if(!error.response)
	{
		notificationParam.message = 'Something went wrong'
		notificationParam.description = 'While communicating with Server.'
		// notification.error(notificationParam)
    store.dispatch(setOpenInternetErrorModal(true));
		return Promise.reject(error);
	}
    if (error.response.status === 500) {
		notificationParam.message = 'Internal Server Error'
        notification.error(notificationParam);
        store.dispatch(setOpenErrorModal(true));
	}
    if (error.response.status === 404) {
		notificationParam.message = 'Page Not Found'
        notificationParam.description = "Please refresh the page."
        notification.error(notificationParam);
	}
    return Promise.reject(error);
  }
);

export default apiInstance;
