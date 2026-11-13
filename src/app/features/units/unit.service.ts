import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Unit, UnitResponse, UnitSingleResponse, CreateUnit, CreateUnitResponse, UpdateUnit, UpdateUnitResponse } from '../../core/models/unit';

@Injectable({
  providedIn: 'root',
})
export class UnitService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/settings/unit/lookup-unit/get-units';
  private createApiUrl = '/api/v1/smu/league/settings/unit/create';
  private updateApiUrl = '/api/v1/smu/league/settings/unit/update';
  private getByCodeApiUrl = '/api/v1/smu/league/settings/unit/lookup-unit/get-unit-by-code';

  getUnits(): Observable<UnitResponse> {
    return this.http.get<UnitResponse>(this.apiUrl);
  }

  getUnitByCode(code: string): Observable<UnitSingleResponse> {
    return this.http.put<UnitSingleResponse>(this.getByCodeApiUrl, { code });
  }

  createUnit(unit: CreateUnit): Observable<CreateUnitResponse> {
    return this.http.post<CreateUnitResponse>(this.createApiUrl, unit);
  }

  updateUnit(unit: UpdateUnit): Observable<UpdateUnitResponse> {
    return this.http.put<UpdateUnitResponse>(this.updateApiUrl, unit);
  }

  deleteUnit(unitCode: string): Observable<any> {
    return this.http.delete(`${this.updateApiUrl}/${unitCode}`);
  }
}
