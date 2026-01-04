import apiClient from './client';

export interface ChatData {
  question: string;
  profession?: 'LAWYER' | 'DEVELOPER' | 'DESIGNER' | 'SMM';
}

export interface ChatResponse {
  id: string;
  question: string;
  aiResponse: string;
  videoSuggestions: Array<{
    id: string;
    title: string;
    description?: string;
    videoUrl: string;
    worker: {
      user: {
        firstName: string;
        lastName: string;
      };
    };
  }>;
  createdAt: string;
}

export interface AISession {
  id: string;
  userId: string;
  question: string;
  aiResponse: string;
  videoSuggestion: string[];
  profession?: string;
  createdAt: string;
}

export const aiTutorApi = {
  chat: async (data: ChatData): Promise<ChatResponse> => {
    const response = await apiClient.post<ChatResponse>('/ai/chat', data);
    return response.data;
  },

  getUserSessions: async (page: number = 1, limit: number = 10) => {
    const response = await apiClient.get('/ai/sessions', {
      params: { page, limit },
    });
    return response.data;
  },
};

