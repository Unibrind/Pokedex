import { createInterface, type Interface } from "readline";
import { getCommands } from "./registry.js";
import { PokeAPI } from "./pokeapi.js";
import type { CLICommand } from "./command.js";
import type { Pokemon } from "./pokeapi.js";

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
    pokedex: Record<string, Pokemon>;
}
export function initState(): State {
    const commands  = getCommands();
    
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });

    return {
        readline: rl,
        commands: commands,
        pokeAPI: new PokeAPI(300_000),
        nextLocationsURL: null,
        prevLocationsURL: null,
        pokedex: {},
    };
}