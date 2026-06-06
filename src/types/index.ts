// Define your API response types here
// Example:
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ApiListResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
