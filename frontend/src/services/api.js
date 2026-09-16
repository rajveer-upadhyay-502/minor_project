import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 120000, // 2 minutes for training tasks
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
  }
};

export const trainingService = {
  start: async ({ filename, target_column, task_type, test_size = 0.2 }) => {
    const response = await api.post('/training/start', {
      filename,
      target_column,
      task_type,
      test_size
    });
    return response.data;
  }
};

export const predictionService = {
  predictSingle: async ({ model_filename, features }) => {
    const response = await api.post('/prediction/single', {
      model_filename,
      features
    });
    return response.data;
  },

  predictBatch: async ({ model_filename, records }) => {
    const response = await api.post('/prediction/batch', {
      model_filename,
      records
    });
    return response.data;
  }
};

export const modelService = {
  list: async () => {
    const response = await api.get('/model/list');
    return response.data;
  },

  downloadUrl: (filename) => `/api/model/download/${filename}`
};

export default api;
