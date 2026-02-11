import type { State } from "./state.js";
import type { Pokemon } from "./pokeapi.js";

export async function commandCatch(
  state: State,
  pokemonName?: string
): Promise<void> {
  if (!pokemonName) {
    console.log("Please provide a Pokemon name.");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemonData = await state.pokeapi.fetchPokemon(pokemonName);

    const chance = Math.random();
    const catchThreshold = 1 - pokemonData.base_experience / 100;
    if (chance > catchThreshold) {
      console.log(`${pokemonName} escaped!`);
      return;
    }

    console.log(`${pokemonName} was caught!`);

    state.pokedex[pokemonName] = {
      name: pokemonData.name,
      height: pokemonData.height,
      weight: pokemonData.weight,
      stats: pokemonData.stats,
      types: pokemonData.types,
    } as Pokemon;
  } catch (err) {
    console.log("Pokemon not found.");
  }
}

