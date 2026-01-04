import apiClient from './client';

export interface Worker {
  id: string;
  userId: string;
  profession: 'LAWYER' | 'DEVELOPER' | 'DESIGNER' | 'SMM';
  specialization?: string;
  bio?: string;
  skills: string[];
  rating: number;
  totalReviews: number;
  isActive: boolean;
  isApproved: boolean;
  location?: string;
  experience?: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
  };
  _count?: {
    jobRequests: number;
    videos: number;
  };
}

export interface UpdateWorkerData {
  specialization?: string;
  bio?: string;
  skills?: string[];
  location?: string;
  experience?: string;
}

export const workersApi = {
  getAllWorkers: async (
    profession?: 'LAWYER' | 'DEVELOPER' | 'DESIGNER' | 'SMM',
    isApproved?: boolean,
    page: number = 1,
    limit: number = 10
  ) => {
    const response = await apiClient.get('/workers', {
      params: { profession, isApproved, page, limit },
    });
    return response.data;
  },

  getWorkerById: async (id: string): Promise<Worker> => {
    const response = await apiClient.get<Worker>(`/workers/${id}`);
    return response.data;
  },

  getMyProfile: async (): Promise<Worker> => {
    const response = await apiClient.get<Worker>('/workers/me');
    return response.data;
  },

  updateMyProfile: async (data: UpdateWorkerData): Promise<Worker> => {
    const response = await apiClient.put<Worker>('/workers/me', data);
    return response.data;
  },
};

