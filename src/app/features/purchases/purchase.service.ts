import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Purchase, PurchaseResponse, PurchaseSingleResponse, CreatePurchase, CreatePurchaseResponse, UpdatePurchase, UpdatePurchaseResponse } from '../../core/models/purchase';

export interface UpdateStatusCommand {
  code: string;
  username: string;
}

@Injectable({
  providedIn: 'root',
})
export class PurchaseService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/purchase/purchase/lookup/get-all';
  private createApiUrl = '/api/v1/smu/league/purchase/create-purchasedet';
  private updateApiUrl = '/api/v1/smu/league/purchase/update-purchase';
  private deleteApiUrl = '/api/v1/smu/league/purchase/delete-purchases';
  private enableApiUrl = '/api/v1/smu/league/purchase/enable-purchase';
  private disableApiUrl = '/api/v1/smu/league/purchase/disable-purchase';

  getPurchases(): Observable<PurchaseResponse> {
    return this.http.get<PurchaseResponse>(this.apiUrl);
  }

  // {
  //     "success": false,
  //     "message": "404 NOT_FOUND \"No static resource api/v1/smu/league/purchase/create-purchase.\""
  // }                                                  /api/v1/smu/league/purchase/create-purchasedet

  getPurchaseByCode(code: string): Observable<PurchaseSingleResponse> {
    return this.http.post<PurchaseSingleResponse>(
      '/api/v1/smu/league/purchase/purchase/lookup/get-by-code',
      { code },
    );
  }

  getPurchaseByStatus(status: string): Observable<PurchaseResponse> {
    return this.http.post<PurchaseResponse>(
      '/api/v1/smu/league/purchase/purchase/lookup/get-by-status',
      { status },
    );
  }

  createPurchase(purchase: CreatePurchase): Observable<CreatePurchaseResponse> {
    return this.http.post<CreatePurchaseResponse>(this.createApiUrl, purchase);
  }

  updatePurchase(purchase: UpdatePurchase): Observable<UpdatePurchaseResponse> {
    return this.http.put<UpdatePurchaseResponse>(this.updateApiUrl, purchase);
  }

  deletePurchase(purchaseCode: string): Observable<any> {
    return this.http.delete(`${this.deleteApiUrl}/${purchaseCode}`);
  }

  enablePurchase(command: UpdateStatusCommand): Observable<any> {
    return this.http.put(this.enableApiUrl, command);
  }

  disablePurchase(command: UpdateStatusCommand): Observable<any> {
    return this.http.put(this.disableApiUrl, command);
  }

  getSuppliers(): Observable<any> {
    return this.http.get('/api/v1/smu/league/settings/supplier/lookup-supplier/get-suppliers');
  }

  getSupplierByCode(code: string): Observable<any> {
    return this.http.put(
      '/api/v1/smu/league/settings/supplier/lookup-supplier/get-supplier-by-code',
      { code },
    );
  }
}
