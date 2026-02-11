import type { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  const response = await state.pokeapi.fetchLocations(
    state.nextLocationsURL ?? undefined
  );

  state.nextLocationsURL = response.next;
  state.previousLocationsURL = response.previous;

  for (const location of response.results) {
    console.log(location.name);
  }
}

