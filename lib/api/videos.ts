import apiClient from './client';

export interface Video {
  id: string;
  workerId: string;
  title: string;
  description?: string;
  category: string;
  tags: string[];
  videoUrl: string;
  thumbnailUrl?: string;
  views: number;
  createdAt: string;
  updatedAt: string;
  worker?: {
    id: string;
    profession: string;
    user: {
      id: string;
      firstName: string;
      lastName: string;
    };
  };
}

export interface CreateVideoData {
  title: string;
  description?: string;
  category: string;
  tags: string[];
  videoUrl: string;
  thumbnailUrl?: string;
}

export const videosApi = {
  createVideo: async (data: CreateVideoData): Promise<Video> => {
    const response = await apiClient.post<Video>('/videos', data);
    return response.data;
  },

  getAllVideos: async (
    category?: string,
    workerId?: string,
    page: number = 1,
    limit: number = 10
  ) => {
    const response = await apiClient.get('/videos', {
      params: { category, workerId, page, limit },
    });
    return response.data;
  },

  getVideoById: async (id: string): Promise<Video> => {
    const response = await apiClient.get<Video>(`/videos/${id}`);
    return response.data;
  },

  getMyVideos: async (page: number = 1, limit: number = 10) => {
    const response = await apiClient.get('/videos/me', {
      params: { page, limit },
    });
    return response.data;
  },

  deleteVideo: async (id: string): Promise<void> => {
    await apiClient.delete(`/videos/${id}`);
  },
};

