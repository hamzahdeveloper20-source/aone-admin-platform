import type { Role } from './roles.js';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  branchId: string | null;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}

export interface SetupStatus {
  needsSetup: boolean;
}

export interface SetupBootstrapRequest {
  businessName: string;
  branchName: string;
  branchCode: string;
  branchAddress?: string;
  adminName?: string;
  adminEmail: string;
  adminPassword: string;
  shopPhone?: string;
  currency?: string;
}

export interface ApiError {
  error: string;
  message: string;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface Branch {
  id: string;
  name: string;
  code: string;
  address?: string | null;
  isActive: boolean;
}

export interface Business {
  id: string;
  name: string;
  phone?: string | null;
  currency: string;
}
