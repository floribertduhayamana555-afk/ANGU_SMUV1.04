import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Shelf, ShelfResponse, ShelfSingleResponse, CreateShelf, CreateShelfResponse, UpdateShelf, UpdateShelfResponse } from '../../core/models/shelf';

export interface UpdateStatusCommand {
  code: string;
  username: string;
}

@Injectable({
  providedIn: 'root',
})
export class ShelfService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/settings/shelf/lookup-shelf/get-shelves';
  private createApiUrl = '/api/v1/smu/league/settings/shelf/create';
  private updateApiUrl = '/api/v1/smu/league/settings/shelf/update';
  private getByCodeApiUrl = '/api/v1/smu/league/settings/shelf/lookup-shelf/get-shelf-by-code';

  getShelves(): Observable<ShelfResponse> {
    return this.http.get<ShelfResponse>(this.apiUrl);
  }

  getShelfByCode(code: string): Observable<ShelfSingleResponse> {
    return this.http.put<ShelfSingleResponse>(this.getByCodeApiUrl, { code });
  }

  createShelf(shelf: CreateShelf): Observable<CreateShelfResponse> {
    return this.http.post<CreateShelfResponse>(this.createApiUrl, shelf);
  }

  updateShelf(shelf: UpdateShelf): Observable<UpdateShelfResponse> {
    return this.http.put<UpdateShelfResponse>(this.updateApiUrl, shelf);
  }

  deleteShelf(shelfCode: string): Observable<any> {
    return this.http.delete(`${this.updateApiUrl}/${shelfCode}`);
  }
}
