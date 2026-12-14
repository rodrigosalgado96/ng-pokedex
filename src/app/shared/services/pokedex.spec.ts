import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { PokedexService } from './pokedex.service';
import { PokedexList } from '../models/pokedex.model';
import { Pokemon } from '../models/pokemon.model';

describe('PokedexService', () => {
  let service: PokedexService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(PokedexService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('loads and maps the Pokemon list', () => {
    let result: PokedexList | undefined;
    service.getPokemonList(0, 151).subscribe((data) => (result = data));

    const request = httpTesting.expectOne('https://pokeapi.co/api/v2/pokemon?offset=0&limit=151');
    request.flush({
      count: 1,
      next: null,
      previous: null,
      results: [{ name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' }],
    });

    expect(result).toEqual({
      count: 1,
      next: null,
      previous: null,
      pokemon: [{ id: 25, name: 'Pikachu' }],
    });
  });

  it('loads and maps Pokemon details', () => {
    let result: Pokemon | undefined;
    service.getPokemonDetails('pikachu').subscribe((data) => (result = data));

    const request = httpTesting.expectOne('https://pokeapi.co/api/v2/pokemon/pikachu');
    request.flush({
      name: 'pikachu',
      height: 4,
      weight: 60,
      sprites: {
        versions: {
          'generation-iii': {
            emerald: { front_default: 'pikachu.png' },
          },
        },
      },
      types: [{ type: { name: 'electric', url: 'electric-url' } }],
    });

    expect(result).toEqual({
      name: 'Pikachu',
      height: 4,
      weight: 60,
      sprite: 'pikachu.png',
      types: ['electric'],
    });
  });
});
