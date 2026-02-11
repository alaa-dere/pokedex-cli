import { commandPokedex } from "./command_pokedex.js";
import { commandInspect } from "./command_inspect.js";
import { commandCatch } from "./command_catch.js";
import { commandExplore } from "./command_explore.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import type { State } from "./state.js";

export function registerCommands(state: State) {
state.commands.pokedex= {
  name: "pokedex",
  description: "List all the Pokemon you have caught",
  callback: commandPokedex,
};
state.commands.inspect= {
      name: "inspect",
      description: "Inspect a Pokémon you have caught",
      callback: commandInspect,
    };
state.commands.catch = {
  name: "catch",
  description: "Catch a Pokemon",
  callback: commandCatch,
};

  state.commands.exit = {
    name: "exit",
    description: "Exits the Pokedex",
    callback: commandExit,
  };

  state.commands.help = {
    name: "help",
    description: "Displays a help message",
    callback: commandHelp,
  };

  state.commands.map = {
    name: "map",
    description: "Displays the next 20 locations",
    callback: commandMap,
  };
state.commands.explore = {
  name: "explore",
  description: "Explore a location area",
  callback: commandExplore,
};

  state.commands.mapb = {
    name: "mapb",
    description: "Displays the previous 20 locations",
    callback: commandMapBack,
  };
}

