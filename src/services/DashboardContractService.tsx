import HttpService from "../auth/HttpService";

const url_prefix = 'api/';

class  DashboardContractService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async getContractCount() {
    return await this.http.get('dashboardContractByContractType');
  }
  
}

export default  DashboardContractService;