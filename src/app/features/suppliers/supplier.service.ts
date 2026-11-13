import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Supplier, SupplierResponse, SupplierSingleResponse, CreateSupplier, CreateSupplierResponse, UpdateSupplier, UpdateSupplierResponse } from '../../core/models/supplier';

@Injectable({
  providedIn: 'root',
})
export class SupplierService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/settings/supplier/lookup-supplier/get-suppliers';
  private createApiUrl = '/api/v1/smu/league/settings/supplier/create';
  private updateApiUrl = '/api/v1/smu/league/settings/supplier/update';
  private getByCodeApiUrl = '/api/v1/smu/league/settings/supplier/lookup-supplier/get-supplier-by-code';

  getSuppliers(): Observable<SupplierResponse> {
    return this.http.get<SupplierResponse>(this.apiUrl);
  }

  getSupplierByCode(code: string): Observable<SupplierSingleResponse> {
    return this.http.put<SupplierSingleResponse>(this.getByCodeApiUrl, { code });
  }

  createSupplier(supplier: CreateSupplier): Observable<CreateSupplierResponse> {
    return this.http.post<CreateSupplierResponse>(this.createApiUrl, supplier);
  }

  updateSupplier(supplier: UpdateSupplier): Observable<UpdateSupplierResponse> {
    return this.http.put<UpdateSupplierResponse>(this.updateApiUrl, supplier);
  }

  deleteSupplier(supplierCode: string): Observable<any> {
    return this.http.delete(`${this.updateApiUrl}/${supplierCode}`);
  }
}
