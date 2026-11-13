export interface Incident {
  incidentId: string;
  incidentCode: string;
  incidentName: string;
  productCode: string;
  productName: string;
  qty: number;
  price: number;
  amount: number;
  purchaseCode: string;
  recordDate: string;
  pharmaCode: string;
  pharmaName: string;
  username: string;
  status: string;
  createdDate: string;
  createdAt: string;
  createdMonth: string;
  createdYear: string;
}

export interface IncidentResponse {
  success: boolean;
  incidentResponses: Incident[];
}

export interface IncidentSingleResponse {
  success: boolean;
  incidentResponse: Incident;
}

export interface CreateIncident {
  incidentName: string;
  productCode: string;
  productName: string;
  qty: number;
  price: number;
  amount: number;
  purchaseCode: string;
  recordDate: string;
  pharmaCode: string;
  pharmaName: string;
}

export interface CreateIncidentResponse {
  success: boolean;
  message: string;
}

export interface UpdateIncident {
  incidentCode: string;
  incidentName: string;
  productCode: string;
  productName: string;
  amount: number;
  purchaseCode: string;
  recordDate: string;
  pharmaCode: string;
  pharmaName: string;
  userCode: string;
  userFullname: string;
}

export interface UpdateIncidentResponse {
  success: boolean;
  message: string;
}
