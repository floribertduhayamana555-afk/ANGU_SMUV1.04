export interface Unit {
  unitId: string;
  unitCode: string;
  unitName: string;
}

export interface UnitResponse {
  success: boolean;
  unitResponses: Unit[];
}

export interface UnitSingleResponse {
  success: boolean;
  unitResponse: Unit;
}

export interface CreateUnit {
  unitName: string;
}

export interface CreateUnitResponse {
  success: boolean;
  message: string;
}

export interface UpdateUnit {
  code: string;
  unitName: string;
  user: string;
}

export interface UpdateUnitResponse {
  success: boolean;
  message: string;
}
