import { initState } from "./state.js";
import { registerCommands } from "./commands_registry.js";
import { startREPL } from "./repl.js";

function main() {
  const state = initState();
  registerCommands(state);
  startREPL(state);
}

main();

