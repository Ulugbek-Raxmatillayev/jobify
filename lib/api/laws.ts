import apiClient from './client';

export interface Law {
  id: string;
  title: string;
  content: string;
  category: string;
  articleCount: number;
  updatedAt: string;
  createdAt: string;
}

export const lawsApi = {
  getAllLaws: async (category?: string, page: number = 1, limit: number = 10) => {
    const response = await apiClient.get('/laws', {
      params: { category, page, limit },
    });
    return response.data;
  },

  getLawById: async (id: string): Promise<Law> => {
    const response = await apiClient.get<Law>(`/laws/${id}`);
    return response.data;
  },

  getCategories: async (): Promise<string[]> => {
    const response = await apiClient.get<string[]>('/laws/categories');
    return response.data;
  },
};

