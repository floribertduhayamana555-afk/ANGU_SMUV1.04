export interface Role {
  roleId: string;
  roleCode: string;
  roleName: string;
  description: string;
  permissions: string;
}

export interface RoleResponse {
  roleId: string;
  roleCode: string;
  roleName: string;
  description: string;
  permissions: string[];
}

export interface RoleListResponse {
  success: boolean;
  roleResponses: RoleResponse[];
}

export interface CreateRoleCommand {
  roleName: string;
  description: string;
}

export interface UpdateRoleCommand {
  roleId: string;
  roleName: string;
  permissions: string[];
}
