import { apiClient } from 'lib/api-client';

type AuthResponse = { accessToken: string };

export const loginRequest = (data: unknown) =>
  apiClient<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const registerRequest = (data: unknown) =>
  apiClient<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  });