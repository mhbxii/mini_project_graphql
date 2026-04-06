export interface User {
  id: number;
  username: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  user: User;
  comments: Comment[];
}

export interface Comment {
  id: number;
  content: string;
  createdAt: string;
  user: User;
}

export interface LoginResponse {
  success: boolean;
  token?: string;
  userId?: number;
  username?: string;
  error?: string;
}