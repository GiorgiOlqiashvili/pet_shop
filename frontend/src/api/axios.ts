import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://YOUR_SWAGGER_API_URL',
});
