import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Family, FamilyResponse, FamilySingleResponse, CreateFamily, CreateFamilyResponse, UpdateFamily, UpdateFamilyResponse } from '../../core/models/family';

@Injectable({
  providedIn: 'root',
})
export class FamilyService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/settings/family/lookup-family/get-families';
  private createApiUrl = '/api/v1/smu/league/settings/family/create';
  private updateApiUrl = '/api/v1/smu/league/settings/family/update';
  private getByCodeApiUrl = '/api/v1/smu/league/settings/family/lookup-family/get-family-by-code';

  getFamilies(): Observable<FamilyResponse> {
    return this.http.get<FamilyResponse>(this.apiUrl);
  }

  getFamilyByCode(code: string): Observable<FamilySingleResponse> {
    return this.http.put<FamilySingleResponse>(this.getByCodeApiUrl, { code });
  }

  createFamily(family: CreateFamily): Observable<CreateFamilyResponse> {
    return this.http.post<CreateFamilyResponse>(this.createApiUrl, family);
  }

  updateFamily(family: UpdateFamily): Observable<UpdateFamilyResponse> {
    return this.http.put<UpdateFamilyResponse>(this.updateApiUrl, family);
  }

  deleteFamily(familyCode: string): Observable<any> {
    return this.http.delete(`${this.updateApiUrl}/${familyCode}`);
  }
}
