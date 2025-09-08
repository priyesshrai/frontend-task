export interface User {
  id: number;
  email: string;
  password: string;
}
export type Post = {
  id: number;
  title: string;
  body: string;
  image:string;
  likes: number;
};
export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

export type PaginatedResponse = {
  data: Post[];
  page: number;
  total: number;
  pageCount: number;
  hasMore: boolean;
};