export interface Supplier {
  supplierId: string;
  supplierCode: string;
  supplierName: string;
  nickname: string;
  phoneNo: string;
  nif: string;
  rc: string;
  address: string;
  routeNo: string;
  houseNo: string;
  status: string;
  logCreatedAt: string;
  logCreatedDate: string;
  logCreatedMonth: string;
  logCreatedYear: string;
}

export interface SupplierResponse {
  success: boolean;
  supplierResponses: Supplier[];
}

export interface SupplierSingleResponse {
  success: boolean;
  supplierResponse: Supplier;
}

export interface CreateSupplier {
  supplierName: string;
  nickname?: string;
  phoneNo?: string;
  nif?: string;
  rc?: string;
  address?: string;
  routeNo?: string;
  houseNo?: string;
}

export interface CreateSupplierResponse {
  success: boolean;
  message: string;
}

export interface UpdateSupplier {
  code: string;
  supplierName: string;
  nickname?: string;
  phoneNo?: string;
  nif?: string;
  rc?: string;
  address?: string;
  routeNo?: string;
  houseNo?: string;
  user: string;
}

export interface UpdateSupplierResponse {
  success: boolean;
  message: string;
}
