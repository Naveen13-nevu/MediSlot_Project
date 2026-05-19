import api from './api';

const appointmentService = {
  book: (data) => api.post('/appointments', data),
  getByPatient: (patientId) => api.get(`/appointments/patient/${patientId}`),
  cancel: (id) => api.delete(`/appointments/${id}`),
};

export default appointmentService;
