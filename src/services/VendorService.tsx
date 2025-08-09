import HttpService from "../auth/HttpService";

const url_prefix = '';

class VendorService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async createVendor(data: any) {
    return await this.http.post('Vendors', data);
  }

  async getVendors() {
    return await this.http.get('Vendor');
  }

  async getSingleVendor(id: any) {
    return await this.http.get(`vendors(${id})?$expand=${"vendorCOIs($expand=RBAC_Users($select=FullName),RBAC_Users1($select=FullName)),vendorCOIs($filter=(isDeleted ne true or isDeleted eq null)),contracts($expand=entityMaster($select=entityID,entityName),contractType,RBAC_Users($select=FullName),contractStatus($expand=status))"}`);
  }

  async updateVendorDetail(data: any, id: any) {
    return await this.http.put(`Vendors(${id})`, data);
  }

  async updateVendorCOI(data: any, id: any) {
    return await this.http.put(`VendorCOIS(${id})`, data);
  }

  async createVendorCOI(data: any) {
    return await this.http.post('VendorCOIS', data);
  }
  async deleteVendorCOI(id:number) {
    return await this.http.delete(`VendorCOIS(${id})`);
  }
  async getVendorContracts(id: any) {
    return await this.http.get(`api/VendorContractsSP?vendorID=${id}`);
  }
  async getExpireContract() {
    return await this.http.get('expiringContract');
  }
  // async getcontractByVendorID(id: any) {
  //   return await this.http.get(`contractByVendorID(${id})`);
  // }
  
}

export default VendorService;
