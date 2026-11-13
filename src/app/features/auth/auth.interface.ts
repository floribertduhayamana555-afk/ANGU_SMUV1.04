export interface LoginRequest {
  username: string;
  password: string;
}

export interface Auth {
  accessToken: string;
}

export interface UserAuth {
  fullName: string;
  username: string;
  userCode: string;
  villageCode: string;
  villageName: string;
  countryCode: string;
  countryName: string;
  role: string[];
  permissions: string[];
}

export interface LoginResponse {
  success: boolean;
  auth: Auth;
  userAuth: UserAuth;
}
