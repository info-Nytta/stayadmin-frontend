import { HttpHeaders } from '@angular/common/http';

export function getAuthHttpHeaders(): HttpHeaders {
  const token = localStorage.getItem('token');

  if (token) {
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
  }

  return new HttpHeaders();
}