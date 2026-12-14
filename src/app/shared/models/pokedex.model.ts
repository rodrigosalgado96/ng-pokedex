export interface PokedexListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokedexListResponse[];
}

export interface PokedexListResponse {
  name: string;
  url: string;
}

export interface PokedexList {
  count: number;
  next: string | null;
  previous: string | null;
  pokemon: PokedexListItem[];
}

export interface PokedexListItem {
  id: number;
  name: string;
}
