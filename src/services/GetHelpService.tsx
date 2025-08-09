import HttpService from "../auth/HttpService";

const url_prefix = 'api/';

class  GetHelpService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async getHelpData(helpno:string, filter:any ) {
    const body ={
        "helpno": helpno,
        "filters": filter
    }
    return await this.http.post('HelpSetup/GetHelpData', body);
  }

  
}

export default  GetHelpService;
