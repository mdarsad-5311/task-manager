export interface User {
  id: number;
  username: string;
  email: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
}

export interface LoginCredentials {
  username?: string;
  password?: string;
}

export interface RegisterCredentials {
  username?: string;
  email?: string;
  password?: string;
  password_confirmation?: string;
}
