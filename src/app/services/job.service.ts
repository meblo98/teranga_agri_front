import { Injectable } from '@angular/core';
import { HttpParams, HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class JobService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) { }

  getJobs(location: string = ''): Observable<any[]> {
    let params = new HttpParams();
    if (location) params = params.set('location', location);
    return this.http.get<any[]>(`${this.apiUrl}/job-offers`, { params });
  }

  getJobById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/job-offers/${id}`);
  }

  getTechnicians(specialty: string = ''): Observable<any[]> {
    let params = new HttpParams();
    if (specialty) params = params.set('specialty', specialty);
    return this.http.get<any[]>(`${this.apiUrl}/technicians`, { params });
  }

  createJob(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/job-offers`, data);
  }
}
