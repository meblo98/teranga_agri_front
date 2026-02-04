import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LandService {
  private apiUrl = 'http://localhost:8000/api/lands';

  constructor(private http: HttpClient) { }

  getLands(filters: any = {}): Observable<any[]> {
    let params = new HttpParams();
    if (filters.region) params = params.set('region', filters.region);
    if (filters.type) params = params.set('type', filters.type);
    
    return this.http.get<any[]>(this.apiUrl, { params });
  }

  getLandById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  createLand(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  updateLand(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data);
  }

  deleteLand(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  getUserLands(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/my-lands`);
  }

  sendContactRequest(data: { land_id: number, message: string }): Observable<any> {
    return this.http.post<any>('http://localhost:8000/api/contact-requests', data);
  }

  getReceivedContactRequests(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:8000/api/contact-requests/received');
  }
}
