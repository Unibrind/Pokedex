import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2/location-area";
  private static readonly pokemonURL = "https://pokeapi.co/api/v2/pokemon";
  #interval: number;
  #cache: Cache;

  constructor(cacheInterval: number) {
    this.#interval = cacheInterval;
    this.#cache = new Cache(this.#interval);
}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? PokeAPI.baseURL;
    const cached = this.#cache.get<ShallowLocations>(url);
    if (cached !== undefined){
      //console.log("Cache hit:", url);
      return cached;
    }

    //console.log("Network request:", url);
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    const data: ShallowLocations = await response.json();
    this.#cache.add(url, data);

    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/${locationName}`;
    const cached = this.#cache.get<Location>(url);
    if (cached !== undefined){
      return cached;
    }


    const response = await fetch(`${PokeAPI.baseURL}/${locationName}`);
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }
    const data: Location = await response.json();
    this.#cache.add(url, data);
    
    return data;
  }


  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.pokemonURL}/${pokemonName}`;

    const cached = this.#cache.get<Pokemon>(url);
    if (cached !== undefined) {
      return cached;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data: Pokemon = await response.json();
    this.#cache.add(url, data);

    return data;
}


  closeCache() {
    this.#cache.stopReapLoop()
  }
}

export type ShallowLocations = {
    count: number,
    next: string | null,
    previous:string | null,
    results: {
        name: string,
        url: string
    }[],
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};


export type Pokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
};
