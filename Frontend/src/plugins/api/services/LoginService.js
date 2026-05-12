import { API_BASE_URL, fetchData } from '../apiConfig.js';

class LoginService {
  async authorizationUser(email, password) {
    const url = `${API_BASE_URL}/login/auth?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;
    return fetchData(url);
  }
}

const service = new LoginService();
export default service;