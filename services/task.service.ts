import api from '../lib/api';
import { Task, TaskCreateData, TaskUpdateData } from '../types/task';

interface FetchTasksParams {
  search?: string;
  status?: string;
  priority?: string;
  ordering?: string;
}

export const taskService = {
  async getTasks(params?: FetchTasksParams): Promise<Task[]> {
    const response = await api.get('/tasks/', { params });
    // Assuming backend pagination is not enabled or returns an array.
    // If paginated, it might be response.data.results. Handling both:
    return response.data.results ? response.data.results : response.data;
  },

  async getTask(id: string | number): Promise<Task> {
    const response = await api.get(`/tasks/${id}/`);
    return response.data;
  },

  async createTask(data: TaskCreateData): Promise<Task> {
    const response = await api.post('/tasks/', data);
    return response.data;
  },

  async updateTask(id: string | number, data: TaskUpdateData): Promise<Task> {
    const response = await api.patch(`/tasks/${id}/`, data);
    return response.data;
  },

  async deleteTask(id: string | number): Promise<void> {
    await api.delete(`/tasks/${id}/`);
  },

  async completeTask(id: string | number): Promise<Task> {
    const response = await api.patch(`/tasks/${id}/complete/`);
    return response.data;
  }
};
