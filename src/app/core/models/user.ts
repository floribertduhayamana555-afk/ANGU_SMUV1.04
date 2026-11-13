export interface User {
  userId: string;
  userCode: string;
  username: string;
  fullname: string;
  phoneNo: string;
  email: string;
  countryCode: string;
  countryName: string;
  pharmaName: string;
  pharmaCode: string;
  password: string;
  password1: string;
  roleCode: string;
  roleName: string;
  status: string;
  image: string;
  logCreatedDate: string;
  logCreatedAt: string;
  logCreatedMonth: string;
  logCreatedYear: string;
  logUpdatedDate: string;
}

export interface UserResponse {
  username: string;
  fullname: string;
  phoneNo: string;
  email: string;
  countryName: string;
  pharmaName: string;
  roleName: string;
  status: string;
  image: string;
  logCreatedDate: string;
  logCreatedAt: string;
  logCreatedMonth: string;
  logCreatedYear: string;
}

export interface UserListResponse {
  success: boolean;
  userResponses: UserResponse[];
}

export interface CreateUserCommand {
  username: string;
  fullname: string;
  phoneNo: string;
  email: string;
  countryCode: string;
  countryName: string;
  pharmaName: string;
  pharmaCode: string;
  password: string;
  password1: string;
  roleCode: string;
  roleName: string;
  image?: File;
}

export interface UpdateUserCommand {
  userCode: string;
  username: string;
  fullname: string;
  phoneNo: string;
  email: string;
  countryCode: string;
  countryName: string;
  pharmaName: string;
  pharmaCode: string;
  roleCode: string;
  roleName: string;
  image?: File;
}

export interface UpdateStatusCommand {
  code: string;
  username: string;
}
