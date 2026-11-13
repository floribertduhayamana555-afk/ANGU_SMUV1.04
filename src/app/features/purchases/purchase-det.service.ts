import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PurchaseDet, PurchaseDetResponse, PurchaseDetSingleResponse, CreatePurchaseDet, CreatePurchaseDetResponse, UpdatePurchaseDet, UpdatePurchaseDetResponse } from '../../core/models/purchase-det';

export interface UpdateStatusCommand {
  code: string;
  username: string;
}

@Injectable({
  providedIn: 'root',
})
export class PurchaseDetService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/purchase/purchasedet/lookup/get-all';
  private createApiUrl = '/api/v1/smu/league/purchase/create-purchasedet';
  private updateApiUrl = '/api/v1/smu/league/purchase/update-purchasedet';
  private deleteApiUrl = '/api/v1/smu/league/purchase/delete-purchases';
  private enableApiUrl = '/api/v1/smu/league/purchase/enable-purchasedet';
  private disableApiUrl = '/api/v1/smu/league/purchase/disable-purchasedet';

  getPurchaseDets(): Observable<PurchaseDetResponse> {
    return this.http.get<PurchaseDetResponse>(this.apiUrl);
  }

  getPurchaseDetByCode(code: string): Observable<PurchaseDetSingleResponse> {
    return this.http.post<PurchaseDetSingleResponse>('/api/v1/smu/league/purchase/purchasedet/lookup/get-by-productCode', { code });
  }

  getPurchaseDetByStatus(status: string): Observable<PurchaseDetResponse> {
    return this.http.post<PurchaseDetResponse>('/api/v1/smu/league/purchase/purchasedet/lookup/get-by-status', { status });
  }

  createPurchaseDet(purchaseDet: CreatePurchaseDet): Observable<CreatePurchaseDetResponse> {
    return this.http.post<CreatePurchaseDetResponse>(this.createApiUrl, purchaseDet);
  }

  updatePurchaseDet(purchaseDet: UpdatePurchaseDet): Observable<UpdatePurchaseDetResponse> {
    return this.http.put<UpdatePurchaseDetResponse>(this.updateApiUrl, purchaseDet);
  }

  deletePurchaseDet(purchaseDetCode: string): Observable<any> {
    return this.http.delete(`${this.deleteApiUrl}/${purchaseDetCode}`);
  }

  enablePurchaseDet(command: UpdateStatusCommand): Observable<any> {
    return this.http.put(this.enableApiUrl, command);
  }

  disablePurchaseDet(command: UpdateStatusCommand): Observable<any> {
    return this.http.put(this.disableApiUrl, command);
  }
}
