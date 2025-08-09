import { API_BASE_URL } from '../constants/ApiConstant';
import apiInstance from './Interceptor';

class HttpService {
//   private isApp: boolean;
  private url_prefix: string; 
//   constructor(options: HttpServiceOptions) {
    
//   }

constructor(url_prefix = "") {
  this.url_prefix = url_prefix
}


  async get(url: string, queryParams?: Record<string, any>) {
    try {
      const response = await apiInstance.get(API_BASE_URL+this.url_prefix+url, { params: queryParams });
      return response;
    } catch (error) {
      console.debug("Error from httpService:",error);
      return null;
    }
  }


  async post(url: string, body: any, queryParams?: Record<string, any>) {
    try {
      const response = await apiInstance.post(API_BASE_URL+this.url_prefix+url, body, { params: queryParams });
    //   console.debug("Response from httpService: " + response);
      return response;
    } catch (error) {
      console.debug("Error from httpService:",error);
      return null;
    }
  }

  async put(url: string, body: any, queryParams?: Record<string, any>) {
    try {
      const response = await apiInstance.put(API_BASE_URL+this.url_prefix+url, body, { params: queryParams });
    //   console.debug("Response from httpService: " + response);
      return response;
    } catch (error) {
      console.debug("Error from httpService:",error);
      return null;
    }
  }

  async delete(url: string, queryParams?: Record<string, any>) {
    try {
      const response = await apiInstance.delete(API_BASE_URL+this.url_prefix+url, { params: queryParams });
      return response;
    } catch (error) {
      console.debug("Error from httpService:",error);
      return null;
    }
  }

  // Add other HTTP methods as needed
}

export default HttpService;
