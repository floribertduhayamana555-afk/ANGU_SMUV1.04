export interface Operation {
  operationName: string;
  oldValue: string;
  newValue: string;
  recordDate: string;
  pharmaName: string;
  username: string;
  status: string;
  createdAt: string;
}

export interface OperationResponse {
  success: boolean;
  operationResponses: Operation[];
}
