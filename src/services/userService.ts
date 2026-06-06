import { User } from '../types/index';
import { apiClient, ApiResponse } from './api';

export const userService = {
  /**
   * Busca um usuário por ID
   */
  async getUser(id: string): Promise<User> {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  },

  /**
   * Lista todos os usuários
   */
  async listUsers(
    page: number = 1,
    pageSize: number = 10
  ): Promise<ApiResponse<User[]>> {
    return apiClient.get<User[]>(`/users?page=${page}&pageSize=${pageSize}`);
  },

  /**
   * Cria um novo usuário
   */
  async createUser(userData: Omit<User, 'id'>): Promise<User> {
    const response = await apiClient.post<User>('/users', userData);
    return response.data;
  },

  /**
   * Atualiza um usuário existente
   */
  async updateUser(id: string, userData: Partial<User>): Promise<User> {
    const response = await apiClient.put<User>(`/users/${id}`, userData);
    return response.data;
  },

  /**
   * Deleta um usuário
   */
  async deleteUser(id: string): Promise<void> {
    await apiClient.delete(`/users/${id}`);
  },
};
