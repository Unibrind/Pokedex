
import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import { explore } from "./command_explore.js";
import type { State } from "./state.js";

describe("explore", () => {
  let state: State;

  beforeEach(() => {
    state = {
      pokeAPI: {
        fetchLocation: vi.fn(),
      } as any,
    } as State;

    vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("should fetch the correct location area", async () => {
    vi.mocked(state.pokeAPI.fetchLocation).mockResolvedValue({
      id: 1,
      name: "pastoria-city-area",
      pokemon_encounters: [],
    });

    await explore(state, "pastoria-city-area");

    expect(state.pokeAPI.fetchLocation).toHaveBeenCalledWith(
      "pastoria-city-area",
    );
  });

  test("should display the Pokemon names", async () => {
    vi.mocked(state.pokeAPI.fetchLocation).mockResolvedValue({
      id: 1,
      name: "pastoria-city-area",
      pokemon_encounters: [
        {
          pokemon: {
            name: "tentacool",
            url: "https://pokeapi.co/api/v2/pokemon/72/",
          },
        },
        {
          pokemon: {
            name: "tentacruel",
            url: "https://pokeapi.co/api/v2/pokemon/73/",
          },
        },
      ],
    });

    await explore(state, "pastoria-city-area");

    expect(console.log).toHaveBeenCalledWith(
      expect.stringContaining("Exploring pastoria-city-area..."),
    );
    expect(console.log).toHaveBeenCalledWith(" - tentacool");
    expect(console.log).toHaveBeenCalledWith(" - tentacruel");
  });

  test("should handle a location with no Pokemon", async () => {
    vi.mocked(state.pokeAPI.fetchLocation).mockResolvedValue({
      id: 1,
      name: "empty-area",
      pokemon_encounters: [],
    });

    await explore(state, "empty-area");

    expect(console.log).toHaveBeenCalledWith(
      expect.stringContaining("Exploring empty-area..."),
    );
    expect(console.log).toHaveBeenCalledWith(
      expect.stringContaining("Found Pokemon:"),
    );
  });
});
