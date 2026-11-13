export interface Type {
  typeId: string;
  typeCode: string;
  typeName: string;
}

export interface TypeResponse {
  success: boolean;
  typeResponses: Type[];
}

export interface TypeSingleResponse {
  success: boolean;
  typeResponse: Type;
}

export interface CreateType {
  typeName: string;
}

export interface CreateTypeResponse {
  success: boolean;
  message: string;
}

export interface UpdateType {
  code: string;
  typeName: string;
  user: string;
}

export interface UpdateTypeResponse {
  success: boolean;
  message: string;
}
