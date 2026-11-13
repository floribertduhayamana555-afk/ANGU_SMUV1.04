export interface Stock {
  stockId: string;
  stockCode: string;
  drugCode: string;
  drugName: string;
  qty: number;
  amount: number;
  recordDate: string;
  pharmaCode: string;
  pharmaName: string;
  expiration: string;
  status: string;
  createdDate: string;
  createdAt: string;
  createdMonth: string;
  createdYear: string;
}

export interface StockResponse {
  success: boolean;
  stockResponses: Stock[];
}
