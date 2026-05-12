require('dotenv').config();
const axios = require('axios');

class TablesService {
  constructor() {
    this.apiKey = process.env.TOKEN;
    this.baseURL = process.env.TABLES_API_URL;

    if (!this.apiKey || !this.baseURL) {
      console.error('Ошибка: Не заданы TOKEN или TABLES_API_URL в .env');
    }

    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });
  }

  async _get(tableId, url = '') {
      console.log('url ', url)
      const response = await this.client.get(`/${tableId}/records${url}`);
      console.log('response ', response)
      return response.data;
  }

  async get(tableId, filter = '') {
    if (!tableId) {
      throw new Error('tableId не указан');
    }
    return this._get(tableId, filter);
  }

  async put(tableId, recordId, data) {
    try {
      const response = await this.client.put(
        `/${tableId}/records/${recordId}`,
        data
      );
      return response.data;
    } catch (error) {
      console.error('Ошибка PUT:', error.response?.data || error.message);
      throw error;
    }
  }

  async delete(tableId, recordId) {
    try {
      const response = await this.client.delete(
        `/${tableId}/records/${recordId}`
      );
      return response.data;
    } catch (error) {
      console.error('Ошибка DELETE:', error.response?.data || error.message);
      throw error;
    }
  }
}

module.exports = new TablesService();
