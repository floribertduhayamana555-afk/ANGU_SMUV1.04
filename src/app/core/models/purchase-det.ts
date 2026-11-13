export interface PurchaseDet {
  purchaseDetId: string;
  purchaseDetCode: string;
  purchaseCode: string;
  invoiceNumber: string;
  invoiceDate: string;
  lot: string;
  supplierCode: string;
  supplierName: string;
  drugName: string;
  drugCode: string;
  qty: number;
  expiration: string;
  expirationStatus: string;
  expirationValidator: string;
  pa: number;
  familyCode: string | null;
  familyName: string | null;
  unitCode: string;
  unitName: string;
  typeCode: string;
  typeName: string;
  packageCode: string;
  packageName: string;
  dosage: string | null;
  issuedBy: string;
  status: string;
  logCreatedAt: string;
  logCreatedDate: string;
  logCreatedMonth: string;
  logCreatedYear: string;
}

export interface PurchaseDetResponse {
  success: boolean;
  purchaseDetResponses: PurchaseDet[];
}

export interface PurchaseDetSingleResponse {
  success: boolean;
  purchaseDetResponse: PurchaseDet;
}

export interface CreatePurchaseDet {
  productCode: string;
  productName: string;
  price: number;
  qty: number;
  expiration: string;
  lot: string;
  unitCode?: string;
  unitName?: string;
  typeCode?: string;
  typeName?: string;
  packageCode?: string;
  packageName?: string;
  dosage?: string;
}

export interface CreatePurchaseDetResponse {
  success: boolean;
  message: string;
}

export interface UpdatePurchaseDet {
  code: string;
  productCode: string;
  productName: string;
  price: number;
  qty: number;
  expiration: string;
  lot: string;
  unitCode?: string;
  unitName?: string;
  typeCode?: string;
  typeName?: string;
  packageCode?: string;
  packageName?: string;
  dosage?: string;
  user: string;
}

export interface UpdatePurchaseDetResponse {
  success: boolean;
  message: string;
}
