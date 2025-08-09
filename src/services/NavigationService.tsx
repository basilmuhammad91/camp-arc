import HttpService from "../auth/HttpService";

const url_prefix = 'api/';

class NavigationService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async getNavigations(body: any) {
    return await this.http.post('Navigation', body);
  }
  
}

export default NavigationService;
