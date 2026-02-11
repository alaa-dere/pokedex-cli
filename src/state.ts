// src/state.ts
import type { Pokemon } from "./pokeapi.js";
import { createInterface, type Interface } from "readline";
import { PokeAPI } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
rl: Interface;
  pokeapi: PokeAPI;
  commands: Record<string, CLICommand>;
  nextLocationsURL?: string | null;
  previousLocationsURL?: string | null;
  pokedex: Record<string, Pokemon>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  return {
    rl,
    commands: {},
    pokeapi: new PokeAPI(),
    nextLocationsURL: null,
    previousLocationsURL: null,
pokedex: {}, 
  };
}

