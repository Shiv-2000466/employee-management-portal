import axiosClient from './axiosClient';

const employeeApi = {
  getAll: (params) => axiosClient.get('/employees', { params }).then((r) => r.data),
  getById: (id) => axiosClient.get(`/employees/${id}`).then((r) => r.data),
  create: (payload) => axiosClient.post('/employees', payload).then((r) => r.data),
  update: (id, payload) => axiosClient.put(`/employees/${id}`, payload).then((r) => r.data),
  remove: (id) => axiosClient.delete(`/employees/${id}`).then((r) => r.data),
};

export default employeeApi;
