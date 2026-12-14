import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { PokemonApiResponse, Pokemon } from '../models/pokemon.model';
import { PokedexList, PokedexListResponse } from '../models/pokedex.model';
import { capitalizeFirstLetter } from '../utils/case.utils';

@Injectable({
  providedIn: 'root',
})
export class PokedexService {
  private readonly apiUrl = 'https://pokeapi.co/api/v2/';

  private http = inject(HttpClient);

  getPokemonList(offset: number, limit: number): Observable<PokedexList> {
    return this.http
      .get<PokedexListResponse>(`${this.apiUrl}pokemon?offset=${offset}&limit=${limit}`)
      .pipe(
        map((res) => {
          return this.mapPokedexList(res);
        }),
      );
  }

  getPokemonDetails(pokemonName: string): Observable<Pokemon> {
    return this.http
      .get<PokemonApiResponse>(`${this.apiUrl}pokemon/${pokemonName}`)
      .pipe(map((response) => this.mapPokemon(response)));
  }

  private mapPokemon(response: PokemonApiResponse): Pokemon {
    return {
      name: capitalizeFirstLetter(response.name),
      height: response.height,
      weight: response.weight,
      sprite: response.sprites.versions['generation-iii'].emerald.front_default,
      types: response.types.map(({ type }) => type.name),
    };
  }

  private mapPokedexList(response: PokedexListResponse): PokedexList {
    return {
      count: response.count,
      next: response.next,
      previous: response.previous,
      pokemon: response.results.map((item) => ({
        id: Number(item.url.split('/')[item.url.split('/').length - 2]),
        name: capitalizeFirstLetter(item.name),
      })),
    };
  }
}
