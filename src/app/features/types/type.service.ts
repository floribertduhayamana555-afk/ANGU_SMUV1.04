import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Type, TypeResponse, TypeSingleResponse, CreateType, CreateTypeResponse, UpdateType, UpdateTypeResponse } from '../../core/models/type';

@Injectable({
  providedIn: 'root',
})
export class TypeService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/settings/type/lookup-type/get-types';
  private createApiUrl = '/api/v1/smu/league/settings/type/create';
  private updateApiUrl = '/api/v1/smu/league/settings/type/update';
  private getByCodeApiUrl = '/api/v1/smu/league/settings/type/lookup-type/get-type-by-code';

  getTypes(): Observable<TypeResponse> {
    return this.http.get<TypeResponse>(this.apiUrl);
  }

  getTypeByCode(code: string): Observable<TypeSingleResponse> {
    return this.http.put<TypeSingleResponse>(this.getByCodeApiUrl, { code });
  }

  createType(type: CreateType): Observable<CreateTypeResponse> {
    return this.http.post<CreateTypeResponse>(this.createApiUrl, type);
  }

  updateType(type: UpdateType): Observable<UpdateTypeResponse> {
    return this.http.put<UpdateTypeResponse>(this.updateApiUrl, type);
  }

  deleteType(typeCode: string): Observable<any> {
    return this.http.delete(`${this.updateApiUrl}/${typeCode}`);
  }
}
