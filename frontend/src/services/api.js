import axios from 'axios';
import { auth } from './firebase';

const api = axios.create({
  baseURL: '/api',
  timeout: 120000, // 2 minutes for training tasks
});

// Automatically attach Firebase ID Token to every request
api.interceptors.request.use(async (config) => {
  if (auth?.currentUser) {
    const token = await auth.currentUser.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const datasetService = {
  upload: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/dataset/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  getProfile: async (filename) => {
    const response = await api.get('/dataset/profile', { params: { filename } });
    return response.data;
  },

  list: async () => {
    const response = await api.get('/dataset/list');
    return response.data;
  },

  remove: async (filename) => {
    const response = await api.delete('/dataset/delete', { params: { filename } });
    return response.data;
  },
};

export const trainingService = {
  start: async ({ filename, target_column, task_type, test_size = 0.2 }) => {
    const response = await api.post('/training/start', {
      filename,
      target_column,
      task_type,
      test_size,
    });
    return response.data;
  },
};

export const predictionService = {
  predictSingle: async ({ model_filename, features }) => {
    const response = await api.post('/prediction/single', {
      model_filename,
      features,
    });
    return response.data;
  },

  predictBatch: async ({ model_filename, records }) => {
    const response = await api.post('/prediction/batch', {
      model_filename,
      records,
    });
    return response.data;
  },
};

export const modelService = {
  list: async () => {
    const response = await api.get('/model/list');
    return response.data;
  },

  downloadModel: async (filename) => {
    const response = await api.get(`/model/download/${encodeURIComponent(filename)}`, {
      responseType: 'blob',
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },
};

export default api;
