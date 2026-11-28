import type { State } from "./state.js";

export async function catchPokemon(state: State, pokemonName: string){
    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    const response = await state.pokeAPI.fetchPokemon(pokemonName);
    const baseExperience = response.base_experience;
    const catchChance = Math.max(0.1, 1 - baseExperience / 500);

    if (Math.random() < catchChance) {
        console.log(`${pokemonName} was caught!`);
        state.pokedex[pokemonName] = response;
    }
    else {
        console.log(`${pokemonName} escaped!`);
    }
}