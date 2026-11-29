import type{ State } from "./state.js";

export async function pokedex(state:State){
    if (Object.keys(state.pokedex).length === 0){
        return console.log("No pokemon yet")
    }
    console.log("Your Pokedex:");
    for (const pokemon of Object.keys(state.pokedex)){
        console.log(` - ${pokemon}`);
    }
}