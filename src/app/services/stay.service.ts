import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Stay, StayDetails } from '../models/stay.model';
import { API_URL } from './api-url';
import { getAuthHttpHeaders } from './auth-headers';
import { StayOverview } from '../models/summary.model';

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


  public getStay(id: string) {
    return this.httpClient.get<StayDetails>(
      `${API_URL}/properties/${id}`,
      {
        headers: getAuthHttpHeaders(),
      }
    );
  }


  public createStay(stay: Omit<StayDetails, 'id'>) {
    return this.httpClient.post<StayDetails>(
      `${API_URL}/properties`,
      stay,
      {
        headers: getAuthHttpHeaders(),
      }
    );
  }


  public updateStay(id: string, stay: Omit<StayDetails, 'id'>) {
    return this.httpClient.put<StayDetails>(
      `${API_URL}/properties/${id}`,
      stay,
      {
        headers: getAuthHttpHeaders(),
      }
    );
  }


  public deleteStay(id: string) {
    return this.httpClient.delete<void>(
      `${API_URL}/properties/${id}`,
      {
        headers: getAuthHttpHeaders(),
      }
    );
  }


  public getStayOverview(id: string) {
    return this.httpClient.get<StayOverview>(
      `${API_URL}/properties/${id}/overview`,
      {
        headers: getAuthHttpHeaders(),
      }
    );
  }


}