import HttpService from "../auth/HttpService";

const url_prefix = '';

class MarketService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async getAllMarkets() {
    return await this.http.get('markets');
  }

  async createNewMarket(body: any) {
    return await this.http.post(`markets`, body);
  }

  async updateMarket(data: any, id: any) {
    return await this.http.put(`markets(${id})`, data);
  }

  async deleteMarket(id:number) {
    return await this.http.delete(`markets(${id})`);
  }
  
}

export default MarketService;
