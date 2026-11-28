import type { State } from "./state.js";

export async function explore(state: State, locationArea: string) {
    const response = await state.pokeAPI.fetchLocation(locationArea);
    console.log(`Exploring ${locationArea}...
Found Pokemon:`)
    for (let encounter of response.pokemon_encounters){
        console.log(` - ${encounter.pokemon.name}`);
    }
}