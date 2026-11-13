import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pharmacy, PharmacyResponse, CreatePharmacy, CreatePharmacyResponse, UpdatePharmacy, UpdatePharmacyResponse } from '../../core/models/pharmacy';

export interface UpdateStatusCommand {
  code: string;
  username: string;
}

@Injectable({
  providedIn: 'root',
})
export class PharmacyService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/settings/pharmacy/lookup-pharmacy/get-pharmacies';
  private createApiUrl = '/api/v1/smu/league/settings/pharmacy/create';
  private updateApiUrl = '/api/v1/smu/league/settings/pharmacy/update';
  private deleteApiUrl = '/api/v1/smu/league/settings/pharmacy/delete';
  private enableApiUrl = '/api/v1/smu/league/settings/pharmacy/enable';
  private disableApiUrl = '/api/v1/smu/league/settings/pharmacy/disable';

  getPharmacies(): Observable<PharmacyResponse> {
    return this.http.get<PharmacyResponse>(this.apiUrl);
  }

  createPharmacy(pharmacy: CreatePharmacy): Observable<CreatePharmacyResponse> {
    return this.http.post<CreatePharmacyResponse>(this.createApiUrl, pharmacy);
  }

  updatePharmacy(pharmacy: UpdatePharmacy): Observable<UpdatePharmacyResponse> {
    return this.http.put<UpdatePharmacyResponse>(this.updateApiUrl, pharmacy);
  }

  deletePharmacy(pharmacyCode: string): Observable<any> {
    return this.http.delete(`${this.deleteApiUrl}/${pharmacyCode}`);
  }

  enablePharmacy(command: UpdateStatusCommand): Observable<any> {
    return this.http.put(this.enableApiUrl, command);
  }

  disablePharmacy(command: UpdateStatusCommand): Observable<any> {
    return this.http.put(this.disableApiUrl, command);
  }

  getPharmacyByCode(code: string): Observable<any> {
    return this.http.put('/api/v1/smu/league/settings/pharmacy/lookup-pharmacy/get-pharmacy-by-code', { code });
  }
}
