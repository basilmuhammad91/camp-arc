import HttpService from "../auth/HttpService";

const url_prefix = '';

class  UserService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async getAllRbacUsers() {
    return await this.http.get(`RBAC_Users?$expand=RBAC_Users_Groups`);
  }

  async addRbacUser(body: any) {
    return await this.http.post(`RBAC_Users`, body);
  }

  async updateRbacUser(data: any, id: any) {
    return await this.http.put(`RBAC_Users(${id})`, data);
  }

  async getRbacUserById(id: string | undefined) {
    return await this.http.get(`RBAC_Users/GetByAzureObject?AzureID=${id}`);
  }

  async createNewUserAccount(body: any) {
    return await this.http.post(`api/UserAdb2c/SaveObjectID`, body);
  }
  async updateRbacUsersData(id:any) {

    return await this.http.get(`RBAC_Users(${id})?$expand=RBAC_Users_Groups`);
     
  }
  

  
}

export default  UserService;
