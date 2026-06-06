import { useCallback, useState } from 'react';
import { apiClient, ApiError, ApiResponse } from '../services/api';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
}

export function useApi<T = any>() {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const request = useCallback(
    async (
      endpoint: string,
      method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
      body?: any
    ) => {
      setState({ data: null, loading: true, error: null });

      try {
        let response: ApiResponse<T>;

        switch (method) {
          case 'POST':
            response = await apiClient.post<T>(endpoint, body);
            break;
          case 'PUT':
            response = await apiClient.put<T>(endpoint, body);
            break;
          case 'DELETE':
            response = await apiClient.delete<T>(endpoint);
            break;
          case 'GET':
          default:
            response = await apiClient.get<T>(endpoint);
        }

        setState({ data: response.data, loading: false, error: null });
        return response.data;
      } catch (err) {
        const error: ApiError = {
          message: err instanceof Error ? err.message : 'Unknown error',
          ...(err instanceof Object && err),
        };
        setState({ data: null, loading: false, error });
        throw error;
      }
    },
    []
  );

  return {
    ...state,
    request,
  };
}
