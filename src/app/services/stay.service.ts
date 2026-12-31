import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Stay } from '../models/stay.model';
import { API_URL } from './api-url';
import { getAuthHttpHeaders } from './auth-headers';

@Service()
export class StayService {
  private readonly httpClient = inject(HttpClient);

  public getAllStays(name: string = '', category: string = '') {
  let params = new HttpParams();

  if (name.trim()) {
    params = params.set('name', name.trim());
  }

  if (category) {
    params = params.set('category', category);
  }

  return this.httpClient.get<Stay[]>(`${API_URL}/properties`, {
    headers: getAuthHttpHeaders(),
    params,
  });
}



}