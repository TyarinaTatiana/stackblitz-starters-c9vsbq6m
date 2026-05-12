import { API_BASE_URL, fetchData } from '../apiConfig.js';

class UserService {
  async getAllUsers() {
    const url = `${API_BASE_URL}/users/`;
    return fetchData(url);
  }

  async getUserById(userId) {
    const url = `${API_BASE_URL}/users/getById?id=${userId}`;
    return fetchData(url);
  }
}

const service = new UserService();
export default service;
