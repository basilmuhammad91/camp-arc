import HttpService from "../auth/HttpService";

const url_prefix = 'api/';

class  DashboardService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async getTopCount() {
    return await this.http.get('Dashboard/TopCount');
  }
  
}

export default  DashboardService;
