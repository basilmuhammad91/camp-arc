import HttpService from "../auth/HttpService";

const url_prefix = '';

class  ConversationService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService(url_prefix);
  }

  async getAllThreadsById(id: number) {
    return await this.http.get(`Conversations(${id})`);
  }

  async getAllReplies(id: number) {
    return await this.http.get(`ConversationDetail?id=${id}`);
  }

  async createConversation(data: any) {
    return await this.http.post('Conversations', data);
  }

  async updateConversation(data: any, id: number) {
    return await this.http.put(`Conversations(${id})`, data);
  }

  async deleteConversation(id: number) {
    return await this.http.delete(`Conversations(${id})`);
  }

  async sendReply(data: any) {
    return await this.http.post('ConversationDetails', data);
  }

  
}

export default  ConversationService;
