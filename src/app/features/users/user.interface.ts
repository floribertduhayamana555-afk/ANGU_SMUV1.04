export interface UserResponse {
  id: string;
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
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserCreatedSecondCommand {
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
  id: string;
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
