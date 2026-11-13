export interface Packge {
  packageId: string;
  packageCode: string;
  packageName: string;
}

export interface PackgeResponse {
  success: boolean;
  packageResponses: Packge[];
}

export interface PackgeSingleResponse {
  success: boolean;
  packageResponse: Packge;
}

export interface CreatePackge {
  packageName: string;
}

export interface CreatePackgeResponse {
  success: boolean;
  message: string;
}

export interface UpdatePackge {
  code: string;
  packageName: string;
  user: string;
}

export interface UpdatePackgeResponse {
  success: boolean;
  message: string;
}
