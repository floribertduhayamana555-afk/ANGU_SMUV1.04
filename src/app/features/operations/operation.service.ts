import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Operation, OperationResponse } from '../../core/models/operation';

@Injectable({
  providedIn: 'root',
})
export class OperationService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/operations/operation/lookup/get-all';

  getOperations(): Observable<OperationResponse> {
    return this.http.get<OperationResponse>(this.apiUrl);
  }
}
