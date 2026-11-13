export interface Pharmacy {
  pharmacyId: string;
  pharmacyCode: string;
  pharmacyName: string;
  nickname: string;
  ownerCode: string;
  ownerFullname: string;
  address: string;
  routeNo: string;
  houseNo: string;
  phoneNo: string;
  nif: string;
  rc: string;
  status: string;
  logCreatedAt: string;
  logCreatedDate: string;
  logCreatedMonth: string;
  logCreatedYear: string;
}

export interface PharmacyResponse {
  success: boolean;
  pharmacyResponses: Pharmacy[];
}

export interface PharmacySingleResponse {
  success: boolean;
  pharmacyResponse: Pharmacy;
}

export interface CreatePharmacy {
  pharmacyName: string;
  nickname?: string;
  ownerCode?: string;
  ownerFullname?: string;
  address?: string;
  routeNo?: string;
  houseNo?: string;
  phoneNo?: string;
  nif?: string;
  rc?: string;
}

export interface CreatePharmacyResponse {
  success: boolean;
  message: string;
}

export interface UpdatePharmacy {
  code: string;
  pharmacyName: string;
  nickname?: string;
  ownerCode?: string;
  ownerFullname?: string;
  address?: string;
  routeNo?: string;
  houseNo?: string;
  phoneNo?: string;
  nif?: string;
  rc?: string;
  user: string;
}

export interface UpdatePharmacyResponse {
  success: boolean;
  message: string;
}
