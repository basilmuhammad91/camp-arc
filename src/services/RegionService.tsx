import HttpService from "../auth/HttpService";

const url_prefix = '';

class RegionService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async getAllRegions() {
    return await this.http.get('regions');
  }

  async createNewRegion(body: any) {
    return await this.http.post(`regions`, body);
  }

  async updateRegion(data: any, id: any) {
    return await this.http.put(`regions(${id})`, data);
  }

  async deleteRegion(id:number) {
    return await this.http.delete(`regions(${id})`);
  }
  
}

export default RegionService;
