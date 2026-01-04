import apiClient from './client';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'USER' | 'WORKER' | 'ADMIN';
  createdAt: string;
  worker?: {
    id: string;
    profession: string;
    specialization?: string;
    bio?: string;
    rating: number;
    isApproved: boolean;
  };
}

export interface UpdateUserData {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
}

export const usersApi = {
  getProfile: async (): Promise<User> => {
    const response = await apiClient.get<User>('/users/me');
    return response.data;
  },

  updateProfile: async (data: UpdateUserData): Promise<User> => {
    const response = await apiClient.put<User>('/users/me', data);
    return response.data;
  },

  getAllUsers: async (page: number = 1, limit: number = 10) => {
    const response = await apiClient.get('/users', {
      params: { page, limit },
    });
    return response.data;
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  },
};

