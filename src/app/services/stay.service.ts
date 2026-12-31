import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Stay } from '../models/stay.model';
import { API_URL } from './api-url';
import { getAuthHttpHeaders } from './auth-headers';

@Service()
export class StayService {
  private readonly httpClient = inject(HttpClient);

  public getAllStays() {
    return this.httpClient.get<Stay[]>(`${API_URL}/properties`, {
      headers: getAuthHttpHeaders(),
    });
  }
}