
import { describe, expect, test, vi, afterEach } from "vitest";
import { catchPokemon } from "./command_catch.js";
import type { State } from "./state.js";
import type { Pokemon } from "./pokeapi.js";

describe("catchPokemon", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  const pikachu: Pokemon = {
    id: 25,
    name: "pikachu",
    height: 4,
    weight: 60,
    base_experience: 112,
    stats: [
      { base_stat: 35, stat: { name: "hp" } },
      { base_stat: 55, stat: { name: "attack" } },
      { base_stat: 40, stat: { name: "defense" } },
      { base_stat: 50, stat: { name: "special-attack" } },
      { base_stat: 50, stat: { name: "special-defense" } },
      { base_stat: 90, stat: { name: "speed" } },
    ],
    types: [
      { type: { name: "electric" } },
    ],
  };

  function createMockState(): State {
    return {
      readline: {} as State["readline"],
      commands: {},
      pokeAPI: {
        fetchPokemon: vi.fn().mockResolvedValue(pikachu),
      } as unknown as State["pokeAPI"],
      nextLocationsURL: null,
      prevLocationsURL: null,
      pokedex: {},
    };
  }

  test("should catch a Pokemon and add it to the Pokedex", async () => {
    const state = createMockState();
    vi.spyOn(Math, "random").mockReturnValue(0.1);
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await catchPokemon(state, "pikachu");

    expect(logSpy).toHaveBeenCalledWith(
      "Throwing a Pokeball at pikachu...",
    );
    expect(logSpy).toHaveBeenCalledWith("pikachu was caught!");
    expect(state.pokedex["pikachu"]).toEqual(pikachu);
  });

  test("should fail to catch a Pokemon", async () => {
    const state = createMockState();
    vi.spyOn(Math, "random").mockReturnValue(0.99);
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await catchPokemon(state, "pikachu");

    expect(logSpy).toHaveBeenCalledWith(
      "Throwing a Pokeball at pikachu...",
    );
    expect(logSpy).toHaveBeenCalledWith("pikachu escaped!");
    expect(state.pokedex["pikachu"]).toBeUndefined();
  });
});
