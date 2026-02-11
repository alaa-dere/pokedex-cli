// src/repl.ts
import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(/\s+/);
}

export async function startREPL(state: State) {
  const { rl } = state;

  rl.prompt();

  rl.on("line", async (input: string) => {
    const words = cleanInput(input);

    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const command = state.commands[words[0]];

    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
const args = words.slice(1);
await command.callback(state, ...args);
    } catch (err) {
      console.error("Network error:", err);
    }

    rl.prompt();
  });
}

