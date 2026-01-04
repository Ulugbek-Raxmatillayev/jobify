import apiClient from './client';

export interface DashboardStats {
  overview: {
    totalUsers: number;
    totalWorkers: number;
    totalLawyers: number;
    totalOtherProfessionals: number;
    totalRequests: number;
    pendingRequests: number;
    acceptedRequests: number;
    completedRequests: number;
    activeLegalProblems: number;
    totalVideos: number;
    totalAISessions: number;
  };
  charts: {
    requestsByProfession: Array<{ profession: string; count: number }>;
    requestsByStatus: Array<{ status: string; count: number }>;
    userGrowth: Array<{ createdAt: string; _count: { id: number } }>;
  };
  recentActivity: {
    users: Array<{
      id: string;
      email: string;
      firstName: string;
      lastName: string;
      createdAt: string;
    }>;
    requests: Array<any>;
  };
}

export const adminApi = {
  getDashboardStats: async (): Promise<DashboardStats> => {
    const response = await apiClient.get<DashboardStats>('/admin/dashboard');
    return response.data;
  },

  assignWorkerToUser: async (userId: string, workerId: string) => {
    const response = await apiClient.post(
      `/admin/users/${userId}/assign-worker/${workerId}`
    );
    return response.data;
  },
};

