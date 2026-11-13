export interface Shelf {
  shelfId: string;
  shelfCode: string;
  shelfName: string;
}

export interface ShelfResponse {
  success: boolean;
  shelfResponses: Shelf[];
}

export interface ShelfSingleResponse {
  success: boolean;
  shelfResponse: Shelf;
}

export interface CreateShelf {
  shelfName: string;
}

export interface CreateShelfResponse {
  success: boolean;
  message: string;
}

export interface UpdateShelf {
  code: string;
  shelfName: string;
  user: string;
}

export interface UpdateShelfResponse {
  success: boolean;
  message: string;
}
