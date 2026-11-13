export interface Package {
  packageId: string;
  packageCode: string;
  packageName: string;
  status: string;
  logCreatedAt: string;
  logCreatedDate: string;
  logCreatedMonth: string;
  logCreatedYear: string;
}

export interface PackageResponse {
  success: boolean;
  packageResponses: Package[];
}

export interface PackageSingleResponse {
  success: boolean;
  packageResponse: Package;
}

export interface CreatePackage {
  packageName: string;
}

export interface CreatePackageResponse {
  success: boolean;
  message: string;
}

export interface UpdatePackage {
  code: string;
  packageName: string;
  user: string;
}

export interface UpdatePackageResponse {
  success: boolean;
  message: string;
}
