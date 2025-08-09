import HttpService from "../auth/HttpService";

const url_prefix = '';

class MasterService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async getMasterList() {
    return await this.http.get('api/entityMaster');
  }
  async addEntityMaster(data: any) {
    return await this.http.post('entityMasters', data);
  }

  async getSingleEntityRecord(id: any) {
    return await this.http.get(`entityMasters(${id})?$expand=contractApprovers`);
  }
  async updateEntityMaster(data: any, id: any) {
    return await this.http.put(`entityMasters(${id})`, data);
  }
}

export default MasterService;
