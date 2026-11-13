export interface Family {
  familyId: string;
  familyCode: string;
  familyName: string;
}

export interface FamilyResponse {
  success: boolean;
  familyResponses: Family[];
}

export interface FamilySingleResponse {
  success: boolean;
  familyResponse: Family;
}

export interface CreateFamily {
  familyName: string;
}

export interface CreateFamilyResponse {
  success: boolean;
  message: string;
}

export interface UpdateFamily {
  code: string;
  familyName: string;
  user: string;
}

export interface UpdateFamilyResponse {
  success: boolean;
  message: string;
}
