import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const submitFeedback = (data) => API.post('/feedback', data);
export const getFeedback = () => API.get('/feedback');
export const updateFeedbackStatus = (id, status) => API.put(`/feedback/${id}`, { status });
