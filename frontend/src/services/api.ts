import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface ChatResponse {
  success: boolean;
  response: string;
  model: string;
}

export const sendMessage = async (message: string, model?: string): Promise<ChatResponse> => {
  const response = await api.post<ChatResponse>('/api/chat', {
    message,
    model: model || 'gemini-pro',
  });
  return response.data;
};

export default api;

