import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  InvoiceDetListResponse,
  CreateInvoiceCommand,
  CreateInvoiceResponse,
  GetByProductCodeCommand,
  InvoiceDetSingleResponse
} from '../../core/models/invoice';

@Injectable({
  providedIn: 'root',
})
export class InvoiceService {
  private http = inject(HttpClient);
  private getAllApiUrl = '/api/v1/smu/league/invoices/invoice-det/lookup/get-all';
  private getByProductCodeApiUrl = '/api/v1/smu/league/invoices/invoice-det/lookup/get-by-productCode';
  private createApiUrl = '/api/v1/smu/league/invoices/invoice-det/create-invoice';
  private deleteApiUrl = '/api/v1/smu/league/invoices/delete-invoices';

  getAllInvoices(): Observable<InvoiceDetListResponse> {
    return this.http.get<InvoiceDetListResponse>(this.getAllApiUrl);
  }

  getByProductCode(command: GetByProductCodeCommand): Observable<InvoiceDetSingleResponse> {
    return this.http.post<InvoiceDetSingleResponse>(this.getByProductCodeApiUrl, command);
  }

  createInvoice(command: CreateInvoiceCommand): Observable<CreateInvoiceResponse> {
    return this.http.post<CreateInvoiceResponse>(this.createApiUrl, command);
  }

  deleteAllInvoices(): Observable<any> {
    return this.http.delete(this.deleteApiUrl);
  }
}
