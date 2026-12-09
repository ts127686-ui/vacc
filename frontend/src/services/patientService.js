import api from './api';
export const getPatients = () => api.get('/patients').then((r) => r.data);
export const createPatient = (data) => api.post('/patients', data).then((r) => r.data);
