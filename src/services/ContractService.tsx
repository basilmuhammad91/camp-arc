import HttpService from "../auth/HttpService";

const url_prefix = '';

class  ContractService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async addContractType(data: any) {
    return await this.http.post('ContractTypes', data);
  }

  async updateContractType(data: any, id: any) {
    return await this.http.put(`ContractTypes(${id})`, data);
  }

  async getContractTypeList() {
    return await this.http.get('ContractTypes');
  }

  async getContractTrackingList() {
    return await this.http.get('Contracts');
  }

  async createContract(data: any) {
    return await this.http.post('contracts', data);
  }

  async updateContract(data: any, id: any) {
    return await this.http.put(`contracts(${id})`, data);
  }

  async getSingleContractRecord(id: any) {
    return await this.http.get(`Contracts(${id})?$expand=entityMaster($expand=contractApprovers,market,region),contractHistories($expand=entityMaster,vendor,contractType,status,RBAC_Users),contractFields_Details($expand=contractType_Fields)`);
  }
  async deleteContract(id:number) {
    return await this.http.delete(`ContractTypes(${id})`);
  }
  async getSingleContrat(id: any) {
    return await this.http.get(`contractTypes(${id})?$expand=contractType_Fields`);
 
  }
}

export default  ContractService;
