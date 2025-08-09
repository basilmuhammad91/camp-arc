import HttpService from "../auth/HttpService";

const url_prefix = 'api/';

class  DocumentService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async submitDocuments(body: any) {
    return await this.http.post('Document/Submit', body);
  }

  async getDocuments(body: any) {
    return await this.http.post('Document/GetAllFiles', body);
  }


  
}

export default  DocumentService;
