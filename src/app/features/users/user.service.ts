import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserListResponse, CreateUserCommand, UpdateUserCommand, UpdateStatusCommand } from '../../core/models/user';

export interface RoleResponse {
  success: boolean;
  roleResponse: {
    roleId: string;
    roleCode: string;
    roleName: string;
    description: string;
  };
}

export interface RolesListResponse {
  success: boolean;
  roleResponses: {
    roleId: string;
    roleCode: string;
    roleName: string;
    description: string;
  }[];
}

export interface PharmacyResponse {
  success: boolean;
  pharmacyResponse: {
    pharmacyId: string;
    pharmacyCode: string;
    pharmacyName: string;
    nickname: string;
    ownerCode: string;
    ownerFullname: string;
    address: string;
    routeNo: string;
    houseNo: string;
    phoneNo: string;
    nif: string;
    rc: string;
    status: string;
  };
}

export interface PharmaciesListResponse {
  success: boolean;
  pharmacyResponses: {
    pharmacyId: string;
    pharmacyCode: string;
    pharmacyName: string;
    nickname: string;
    ownerCode: string;
    ownerFullname: string;
    address: string;
    routeNo: string;
    houseNo: string;
    phoneNo: string;
    nif: string;
    rc: string;
    status: string;
  }[];
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/auth/user/lookup-user/get-users';
  private createUrl = '/api/v1/smu/league/auth/user/create-user';
  private updateUrl = '/api/v1/smu/league/users/update';
  private deleteUrl = '/api/v1/smu/league/users/delete';
  private enableUrl = '/api/v1/smu/league/users/enable';
  private disableUrl = '/api/v1/smu/league/users/disable';
  private getByPharmaUrl = '/api/v1/smu/league/users/get-by-pharma-code';
  private getRolesUrl = '/api/v1/smu/league/auth/role/lookup-role/get-roles';
  private getRoleByCodeUrl = '/api/v1/smu/league/auth/role/lookup-role/get-role-by-code';
  private getPharmaciesUrl = '/api/v1/smu/league/settings/pharmacy/lookup-pharmacy/get-pharmacies';
  private getPharmacyByCodeUrl = '/api/v1/smu/league/settings/pharmacy/lookup-pharmacy/get-pharmacy-by-code';

  getUsers(): Observable<UserListResponse> {
    return this.http.get<UserListResponse>(this.apiUrl);
  }

  getUserByPharmaCode(pharmaCode: string): Observable<UserListResponse> {
    return this.http.post<UserListResponse>(this.getByPharmaUrl, { pharmaCode });
  }

  getRoles(): Observable<RolesListResponse> {
    return this.http.get<RolesListResponse>(this.getRolesUrl);
  }

  getRoleByCode(code: string): Observable<RoleResponse> {
    return this.http.put<RoleResponse>(this.getRoleByCodeUrl, { code });
  }

  getPharmacies(): Observable<PharmaciesListResponse> {
    return this.http.get<PharmaciesListResponse>(this.getPharmaciesUrl);
  }

  getPharmacyByCode(code: string): Observable<PharmacyResponse> {
    return this.http.put<PharmacyResponse>(this.getPharmacyByCodeUrl, { code });
  }

  createUser(command: CreateUserCommand): Observable<any> {
    const formData = new FormData();
    Object.keys(command).forEach(key => {
      const value = command[key as keyof CreateUserCommand];
      if (value !== undefined && value !== null) {
        formData.append(key, value as any);
      }
    });
    return this.http.post(this.createUrl, formData);
  }

  updateUser(command: UpdateUserCommand): Observable<any> {
    const formData = new FormData();
    Object.keys(command).forEach(key => {
      const value = command[key as keyof UpdateUserCommand];
      if (value !== undefined && value !== null) {
        formData.append(key, value as any);
      }
    });
    return this.http.put(this.updateUrl, formData);
  }

  deleteUser(userCode: string): Observable<any> {
    return this.http.delete(`${this.deleteUrl}/${userCode}`);
  }

  enableUser(command: UpdateStatusCommand): Observable<any> {
    return this.http.put(this.enableUrl, command);
  }

  disableUser(command: UpdateStatusCommand): Observable<any> {
    return this.http.put(this.disableUrl, command);
  }
}
