import type { State } from "./state.js";

export async function commandMapBack(state: State): Promise<void> {
  if (!state.previousLocationsURL) {
    console.log("you're on the first page");
    return;
  }

  const response = await state.pokeapi.fetchLocations(
    state.previousLocationsURL
  );

  state.nextLocationsURL = response.next;
  state.previousLocationsURL = response.previous;

  for (const location of response.results) {
    console.log(location.name);
  }
}

