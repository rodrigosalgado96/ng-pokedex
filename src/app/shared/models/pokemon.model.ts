export interface Pokemon {
  name: string;
  height: number;
  weight: number;
  sprite: string | null; //status.sprites.other.dream_wrold.front_default
  types: string[];
}

export interface PokemonApiResponse {
  name: string;
  height: number;
  weight: number;
  sprites: {
    versions: {
      'generation-iii': {
        emerald: {
          front_default: string | null;
        };
      };
    };
  };
  types: {
    type: {
      name: string;
      url: string;
    };
  }[];
}
