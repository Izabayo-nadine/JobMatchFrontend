import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

export interface Employer {
  id: string | number;
  name: string;
  email: string;
  logo?: string;
  industry?: string;
  location?: string;
  openPositions?: number;
  description?: string;
  jobs?: any[];
  featured?: boolean;
}

interface SearchParams {
  query?: string;
  location?: string;
  page?: number;
  limit?: number;
}

export interface SearchResponse {
  employers: Employer[];
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class EmployerService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  searchEmployers(params: SearchParams): Observable<SearchResponse> {
    let httpParams = new HttpParams();
    if (params.query) {
      httpParams = httpParams.set('query', params.query);
    }
    if (params.location) {
      httpParams = httpParams.set('location', params.location);
    }
    if (params.page) {
      httpParams = httpParams.set('page', params.page.toString());
    }
    if (params.limit) {
      httpParams = httpParams.set('limit', params.limit.toString());
    }

    return this.http.get<any>(`${this.apiUrl}/employers`, { params: httpParams }).pipe(
      map(res => {
        if (Array.isArray(res)) {
          return { employers: res, total: res.length };
        }
        return { employers: res.employers || [], total: res.total || 0 };
      })
    );
  }

  getEmployerById(id: string | number): Observable<Employer> {
    return this.http.get<Employer>(`${this.apiUrl}/employers/${id}`);
  }
}