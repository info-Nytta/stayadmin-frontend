import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { LoginResponse } from '../models/login-response.model';
import { API_URL } from './api-url';

@Service()
export class AuthService {
  private readonly httpClient = inject(HttpClient);

  public login(username: string, password: string) {
    return this.httpClient.post<LoginResponse>(
      `${API_URL}/auth/login`,
      { username, password }
    );
  }
}