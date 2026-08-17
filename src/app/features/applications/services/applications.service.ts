import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface Application {
  id: string;
  jobId: string;
  userId: string;
  status: string;
  resume: string;
  coverLetter?: string;
  createdAt: string;
  updatedAt: string;
  job?: any;
  user?: any;
}

@Injectable({
  providedIn: 'root'
})
export class ApplicationsService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  apply(jobId: string, resume: string, coverLetter?: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/applications`, { jobId, resume, coverLetter });
  }

  getUserApplications(): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.apiUrl}/applications/user`);
  }

  getJobApplications(jobId: string): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.apiUrl}/applications/job/${jobId}`);
  }

  updateStatus(id: string, status: string): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/applications/${id}/status`, { status });
  }
}