import axios from 'axios';
const API = axios.create({
  baseURL: process.env.REACT_APP_API_BASE || 'http://localhost:8080/api'
});

export function setAuthToken(token){
  if(token) API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  else delete API.defaults.headers.common['Authorization'];
}

export default API;
