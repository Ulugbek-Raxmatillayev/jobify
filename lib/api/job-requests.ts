import apiClient from './client';

export interface JobRequest {
  id: string;
  userId: string;
  workerId?: string;
  profession: 'LAWYER' | 'DEVELOPER' | 'DESIGNER' | 'SMM';
  subject: string;
  problemDescription: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED';
  workerResponse?: string;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
  };
  worker?: {
    id: string;
    profession: string;
    specialization?: string;
    user: {
      id: string;
      firstName: string;
      lastName: string;
    };
  };
}

export interface CreateJobRequestData {
  profession: 'LAWYER' | 'DEVELOPER' | 'DESIGNER' | 'SMM';
  subject: string;
  problemDescription: string;
}

export interface UpdateRequestStatusData {
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED';
  workerResponse?: string;
}

export const jobRequestsApi = {
  createRequest: async (data: CreateJobRequestData): Promise<JobRequest> => {
    const response = await apiClient.post<JobRequest>('/requests', data);
    return response.data;
  },

  getUserRequests: async (page: number = 1, limit: number = 10) => {
    const response = await apiClient.get('/requests/user', {
      params: { page, limit },
    });
    return response.data;
  },

  getWorkerRequests: async (
    status?: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED',
    page: number = 1,
    limit: number = 10
  ) => {
    const response = await apiClient.get('/requests/worker', {
      params: { status, page, limit },
    });
    return response.data;
  },

  updateRequestStatus: async (
    id: string,
    data: UpdateRequestStatusData
  ): Promise<JobRequest> => {
    const response = await apiClient.put<JobRequest>(`/requests/${id}/status`, data);
    return response.data;
  },
};

