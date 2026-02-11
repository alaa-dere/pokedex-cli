export type PokemonStat = {
  base_stat: number;
  stat: {
    name: string;
  };
};

export type PokemonType = {
  type: {
    name: string;
  };
};

export type Pokemon = {
  name: string;
  height: number;
  weight: number;
  stats: PokemonStat[];
  types: PokemonType[];
};

