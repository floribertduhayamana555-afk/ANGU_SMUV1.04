export interface Purchase {
  purchaseId: string;
  purchaseCode: string;
  invoiceNumber: string;
  invoiceDate: string;
  supplierCode: string;
  supplierName: string;
  pharmaCode: string;
  pharmaName: string;
  qty: number;
  amount: number;
  issuedBy: string;
  recordDate: string;
  status: string;
  logCreatedAt: string;
  logCreatedDate: string;
  logCreatedMonth: string;
  logCreatedYear: string;
}

export interface PurchaseResponse {
  success: boolean;
  purchaseResponses: Purchase[];
}

export interface PurchaseSingleResponse {
  success: boolean;
  purchaseResponse: Purchase;
}

export interface CreatePurchase {
  invoiceNumber: string;
  invoiceDate: string;
  supplierCode: string;
  supplierName: string;
  pharmaCode: string;
  pharmaName: string;
  qty: number;
  amount: number;
  issuedBy?: string;
  recordDate: string;
  username: string;
  createPurchaseDetCommands: CreatePurchaseDetCommand[];
}

export interface CreatePurchaseResponse {
  success: boolean;
  message: string;
}

export interface CreatePurchaseDetCommand {
  productCode: string;
  productName: string;
  price: number;
  qty: number;
  expiration: string;
  lot: string;
  familyCode?: string;
  familyName?: string;
  unitCode?: string;
  unitName?: string;
  typeCode?: string;
  typeName?: string;
  packageCode?: string;
  packageName?: string;
  dosage?: string;
}

export interface UpdatePurchase {
  code: string;
  invoiceNumber: string;
  invoiceDate: string;
  supplierCode: string;
  supplierName: string;
  pharmaCode: string;
  pharmaName: string;
  qty: number;
  amount: number;
  issuedBy?: string;
  recordDate: string;
  user: string;
  createPurchaseDetCommands: CreatePurchaseDetCommand[];
}

export interface UpdatePurchaseResponse {
  success: boolean;
  message: string;
}
