import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RoleListResponse, CreateRoleCommand, UpdateRoleCommand } from '../../core/models/role';

export interface PermissionsResponse {
  success: boolean;
  permissionResponses: {
    permissionId: string;
    permissionCode: string;
    permissionName: string;
    description: string;
  }[];
}

@Injectable({
  providedIn: 'root',
})
export class RoleService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/auth/role/lookup-role/get-roles';
  private createUrl = '/api/v1/smu/league/auth/role/create-role';
  private updateUrl = '/api/v1/smu/league/auth/role/update-role';
  private deleteUrl = '/api/v1/smu/league/auth/role/delete-role';
  private getByCodeUrl = '/api/v1/smu/league/auth/role/lookup-role/get-role-by-code';
  private getPermissionsUrl = '/api/v1/smu/league/auth/role/lookup-role/get-permissions';

  getRoles(): Observable<RoleListResponse> {
    return this.http.get<RoleListResponse>(this.apiUrl);
  }

  getPermissions(): Observable<PermissionsResponse> {
    return this.http.get<PermissionsResponse>(this.getPermissionsUrl);
  }

  getRoleByCode(code: string): Observable<any> {
    return this.http.put(this.getByCodeUrl, { code });
  }

  createRole(command: CreateRoleCommand): Observable<any> {
    return this.http.post(this.createUrl, command);
  }

  updateRole(command: UpdateRoleCommand): Observable<any> {
    return this.http.put(this.updateUrl, command);
  }

  deleteRole(roleId: string): Observable<any> {
    return this.http.delete(`${this.deleteUrl}/${roleId}`);
  }
}
