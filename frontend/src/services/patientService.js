import api from './api';

const patientService = {
  getAll: () => api.get('/patients'),
  getMe: () => api.get('/patients/me'),
  create: (data) => api.post('/patients', data),
};

export default patientService;
