import type{ State } from "./state.js";

export async function inspect(state: State, pokemonName: string) {
    const pokemon = state.pokedex[pokemonName];
    if (pokemon === undefined) {
        console.log("you have not caught that pokemon");
        return;
    }
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);

    console.log("Stats:");
    for (const stat of pokemon.stats) {
        console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
        }

    console.log("Types:");
    for (const stat of pokemon.types) {
        console.log(`  - ${stat.type.name}`);
        }
}