import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Drug, DrugResponse, CreateDrug, CreateDrugResponse, UpdateDrug, UpdateDrugResponse } from '../../core/models/drug';

export interface UpdateStatusCommand {
  code: string;
  username: string;
}

@Injectable({
  providedIn: 'root',
})
export class DrugService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/settings/drug/lookup-drug/get-drugs';
  private createApiUrl = '/api/v1/smu/league/settings/drug/create';
  private updateApiUrl = '/api/v1/smu/league/settings/drug/update';
  private deleteApiUrl = '/api/v1/smu/league/settings/drug/delete';
  private enableApiUrl = '/api/v1/smu/league/settings/drug/enable';
  private disableApiUrl = '/api/v1/smu/league/settings/drug/disable';

  getDrugs(): Observable<DrugResponse> {
    return this.http.get<DrugResponse>(this.apiUrl);
  }

  createDrug(drug: CreateDrug): Observable<CreateDrugResponse> {
    return this.http.post<CreateDrugResponse>(this.createApiUrl, drug);
  }

  updateDrug(drug: UpdateDrug): Observable<UpdateDrugResponse> {
    return this.http.put<UpdateDrugResponse>(this.updateApiUrl, drug);
  }

  deleteDrug(drugCode: string): Observable<any> {
    return this.http.delete(`${this.deleteApiUrl}/${drugCode}`);
  }

  enableDrug(command: UpdateStatusCommand): Observable<any> {
    return this.http.put(this.enableApiUrl, command);
  }

  disableDrug(command: UpdateStatusCommand): Observable<any> {
    return this.http.put(this.disableApiUrl, command);
  }

  getShelves(): Observable<any> {
    return this.http.get('/api/v1/smu/league/settings/shelf/lookup-shelf/get-shelves');
  }

  getShelfByCode(code: string): Observable<any> {
    return this.http.put('/api/v1/smu/league/settings/shelf/lookup-shelf/get-shelf-by-code', { code });
  }
}
