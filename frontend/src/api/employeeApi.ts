import { apiClient } from './axios';
import { Employee } from '../types/employee';

export const employeeApi = {
  getAllEmployees: async (): Promise<Employee[]> => {
    const response = await apiClient.get('/employees');
    return response.data as Employee[];
  },

  getEmployeeById: async (id: number): Promise<Employee> => {
    const response = await apiClient.get(`/employees/${id}`);
    return response.data as Employee;
  },

  createEmployee: async (employee: Omit<Employee, 'id'>): Promise<Employee> => {
    const response = await apiClient.post('/employees', employee);
    return response.data as Employee;
  },

  updateEmployee: async (id: number, employee: Employee): Promise<Employee> => {
    const response = await apiClient.put(`/employees/${id}`, employee);
    return response.data as Employee;
  },

  deleteEmployee: async (id: number): Promise<void> => {
    await apiClient.delete(`/employees/${id}`);
  },
};
