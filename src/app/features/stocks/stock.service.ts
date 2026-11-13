import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StockResponse } from '../../core/models/stock';

export interface PharmacyCodeRequest {
  code: string;
}

@Injectable({
  providedIn: 'root',
})
export class StockService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/stocks/stock/lookup/get-all';
  private byPharmacyUrl = '/api/v1/smu/league/stocks/stock/lookup/get-no-expred-by-codes';

  getStocks(): Observable<StockResponse> {
    return this.http.get<StockResponse>(this.apiUrl);
  }

  getStocksByPharmacyCode(request: PharmacyCodeRequest): Observable<StockResponse> {
    return this.http.post<StockResponse>(this.byPharmacyUrl, request);
  }
}
