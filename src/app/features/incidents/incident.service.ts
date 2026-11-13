import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Incident, IncidentResponse, IncidentSingleResponse, CreateIncident, CreateIncidentResponse, UpdateIncident, UpdateIncidentResponse } from '../../core/models/incident';

@Injectable({
  providedIn: 'root',
})
export class IncidentService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/operations/incident/lookup/get-all';
  private searchApiUrl = '/api/v1/smu/league/operations/incident/lookup/search-by-name';
  private createApiUrl = '/api/v1/smu/league/operations/incident/create-incident';
  private updateApiUrl = '/api/v1/smu/league/operations/incident/update-incident';
  private getByCodeApiUrl = '/api/v1/smu/league/operations/incident/lookup/get-by-incident-incidentCode';
  private enableApiUrl = '/api/v1/smu/league/operations/incident/enable-incident';
  private disableApiUrl = '/api/v1/smu/league/operations/incident/disable-incident';

  getIncidents(): Observable<IncidentResponse> {
    return this.http.get<IncidentResponse>(this.apiUrl);
  }

  searchByName(name: string): Observable<IncidentResponse> {
    return this.http.get<IncidentResponse>(`${this.searchApiUrl}?name=${name}`);
  }

  getIncidentByCode(code: string): Observable<IncidentSingleResponse> {
    return this.http.post<IncidentSingleResponse>(this.getByCodeApiUrl, { code });
  }

  createIncident(incident: CreateIncident): Observable<CreateIncidentResponse> {
    return this.http.post<CreateIncidentResponse>(this.createApiUrl, incident);
  }

  updateIncident(incident: UpdateIncident): Observable<UpdateIncidentResponse> {
    return this.http.put<UpdateIncidentResponse>(this.updateApiUrl, incident);
  }

  enableIncident(code: string): Observable<any> {
    return this.http.put(this.enableApiUrl, { code });
  }

  disableIncident(code: string): Observable<any> {
    return this.http.put(this.disableApiUrl, { code });
  }

  deleteIncident(incidentCode: string): Observable<any> {
    return this.http.delete(`${this.updateApiUrl}/${incidentCode}`);
  }
}
