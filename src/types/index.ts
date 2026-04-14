export interface User {
  id: number;
  email: string;
  name: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}