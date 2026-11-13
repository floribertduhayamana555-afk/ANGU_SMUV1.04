import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Packge, PackgeResponse, PackgeSingleResponse, CreatePackge, CreatePackgeResponse, UpdatePackge, UpdatePackgeResponse } from '../../core/models/packge';

@Injectable({
  providedIn: 'root',
})
export class PackageService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/settings/package/lookup-package/get-packages';
  private createApiUrl = '/api/v1/smu/league/settings/package/create';
  private updateApiUrl = '/api/v1/smu/league/settings/package/update';
  private getByCodeApiUrl = '/api/v1/smu/league/settings/package/lookup-package/get-package-by-code';

  getPackages(): Observable<PackgeResponse> {
    return this.http.get<PackgeResponse>(this.apiUrl);
  }

  getPackageByCode(code: string): Observable<PackgeSingleResponse> {
    return this.http.put<PackgeSingleResponse>(this.getByCodeApiUrl, { code });
  }

  createPackage(packge: CreatePackge): Observable<CreatePackgeResponse> {
    return this.http.post<CreatePackgeResponse>(this.createApiUrl, packge);
  }

  updatePackage(packge: UpdatePackge): Observable<UpdatePackgeResponse> {
    return this.http.put<UpdatePackgeResponse>(this.updateApiUrl, packge);
  }

  deletePackage(packageCode: string): Observable<any> {
    return this.http.delete(`${this.updateApiUrl}/${packageCode}`);
  }
}
