import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import type { CLICommand } from "./command.js";
import { map, mapb } from "./command_map.js";
import { explore } from "./command_explore.js";
import { catchPokemon } from "./command_catch.js";
import { inspect } from "./command_inspect.js"
import { pokedex } from "./command_pokedex.js"


export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
        name: "help",
        description: "Displays a help message",
        callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "Displays the next 20 location areas",
      callback: map,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 location areas",
      callback: mapb,
    },
    explore: {
      name: "explore",
      description: "Explore a location area",
      callback: explore,
    },
    catch: {
      name: "catch",
      description: "Catch a Pokemon",
      callback: catchPokemon,
    },
    inspect: {
      name: "inspect",
      description: "Inspect a caught Pokemon",
      callback: inspect,
    },
    pokedex: {
      name: "pokedex",
      description: "display catched pokemon",
      callback: pokedex,
    },
  };
}