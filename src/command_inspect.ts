import type { State } from "./state.js";

export async function commandInspect(
  state: State,
  pokemonName?: string
): Promise<void> {
  if (!pokemonName) {
    console.log("Please provide a Pokemon name.");
    return;
  }

  const pokemon = state.pokedex[pokemonName.toLowerCase()];

  if (!pokemon) {
    console.log("you have not caught that pokemon");
    return;
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  
  console.log("Stats:");
  pokemon.stats.forEach((s) => {
    console.log(`  -${s.stat.name}: ${s.base_stat}`);
  });

  console.log("Types:");
  pokemon.types.forEach((t) => {
    console.log(`  - ${t.type.name}`);
  });
}
