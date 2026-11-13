export interface InvoiceDet {
  invoiceDetId: string;
  invoiceDetCode: string;
  invoiceCode: string;
  pharmaCode: string;
  pharmaName: string;
  drugCode: string;
  drugName: string;
  qty: number;
  price: number;
  amount: number;
  username: string;
  recordDate: string;
  status: string;
  logCreatedAt: string;
  logCreatedDate: string;
  logCreatedMonth: string;
  logCreatedYear: string;
}

export interface InvoiceDetResponse {
  invoiceCode: string;
  pharmaName: string;
  drugName: string;
  qty: number;
  price: number;
  amount: number;
  username: string;
  recordDate: string;
  status: string;
  logCreatedAt: string;
}

export interface InvoiceDetListResponse {
  success: boolean;
  invoiceDetResponses: InvoiceDetResponse[];
}

export interface CreateInvoiceDetCommand {
  drugCode: string;
  drugName: string;
  qty: number;
  price: number;
}

export interface CreateInvoiceCommand {
  pharmaCode: string;
  pharmaName: string;
  amount: number;
  qty: number;
  username: string;
  recordDate: string;
  createInvoiceDetCommandList: CreateInvoiceDetCommand[];
}

export interface CreateInvoiceResponse {
  success: boolean;
  message: string;
}

export interface GetByProductCodeCommand {
  productCode: string;
}

export interface InvoiceDetSingleResponse {
  success: boolean;
  invoiceDetResponse: InvoiceDetResponse;
}
