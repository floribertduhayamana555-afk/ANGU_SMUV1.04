export interface Drug {
  drugId: string;
  drugCode: string;
  drugName: string;
  shelfCode: string;
  shelfName: string;
  dosage: string;
  genericName: string;
  grpMedicine: string;
  status: string;
  logCreatedAt: string;
  logCreatedDate: string;
  logCreatedMonth: string;
  logCreatedYear: string;
}

export interface DrugResponse {
  success: boolean;
  drugResponses: Drug[];
}

export interface CreateDrug {
  drugName: string;
  shelfCode: string;
  shelfName: string;
  dosage: string;
  genericName: string;
  grpMedicine: string;
}

export interface CreateDrugResponse {
  success: boolean;
  message: string;
}

export interface UpdateDrug {
  code: string;
  drugName: string;
  shelfCode: string;
  shelfName: string;
  dosage: string;
  genericName: string;
  grpMedicine: string;
  user: string;
}

export interface UpdateDrugResponse {
  success: boolean;
  message: string;
}
