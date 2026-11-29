
import { describe, expect, test, vi, afterEach } from "vitest";
import { inspect } from "./command_inspect.js";
import type { State } from "./state.js";
import type { Pokemon } from "./pokeapi.js";

describe("inspect", () => {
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
    types: [{ type: { name: "electric" } }],
  };

  function createMockState(): State {
    return {
      readline: {} as State["readline"],
      commands: {},
      pokeAPI: {} as State["pokeAPI"],
      nextLocationsURL: null,
      prevLocationsURL: null,
      pokedex: {},
    };
  }

  test("should display a message if the Pokemon has not been caught", () => {
    const state = createMockState();
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    inspect(state, "pikachu");

    expect(logSpy).toHaveBeenCalledWith(
      "you have not caught that pokemon",
    );
  });

  test("should display the Pokemon information if it has been caught", () => {
    const state = createMockState();
    state.pokedex["pikachu"] = pikachu;

    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    inspect(state, "pikachu");

    expect(logSpy).toHaveBeenCalledWith("Name: pikachu");
    expect(logSpy).toHaveBeenCalledWith("Height: 4");
    expect(logSpy).toHaveBeenCalledWith("Weight: 60");

    expect(logSpy).toHaveBeenCalledWith("Stats:");
    expect(logSpy).toHaveBeenCalledWith("  -hp: 35");
    expect(logSpy).toHaveBeenCalledWith("  -attack: 55");
    expect(logSpy).toHaveBeenCalledWith("  -defense: 40");
    expect(logSpy).toHaveBeenCalledWith("  -special-attack: 50");
    expect(logSpy).toHaveBeenCalledWith("  -special-defense: 50");
    expect(logSpy).toHaveBeenCalledWith("  -speed: 90");

    expect(logSpy).toHaveBeenCalledWith("Types:");
    expect(logSpy).toHaveBeenCalledWith("  - electric");
  });
});
