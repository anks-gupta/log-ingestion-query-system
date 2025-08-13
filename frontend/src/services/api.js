import axios from 'axios';
const API = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export const getLogs = (params) => axios.get(`${API}/logs`, { params }).then(r => r.data);
export const addLog = (payload) => axios.post(`${API}/logs`, payload).then(r => r.data);
