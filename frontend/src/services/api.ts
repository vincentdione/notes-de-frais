import axios from 'axios';
import type { IHelloResponse } from '@monorepo/shared';

const API_BASE_URL = 'http://localhost:3000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const helloApi = {
  getHello: async (): Promise<IHelloResponse> => {
    const response = await apiClient.get<IHelloResponse>('/hello');
    return response.data;
  },
};
