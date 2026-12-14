import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Action } from '@ngrx/store';
import { provideMockActions } from '@ngrx/effects/testing';
import { firstValueFrom, of, Subject, throwError } from 'rxjs';
import { PokedexService } from '../../../shared/services/pokedex.service';
import { PokedexActions } from './pokedex.actions';
import { PokedexEffects } from './pokedex.effects';

describe('PokedexEffects', () => {
  let actions$: Subject<Action>;
  let service: jasmine.SpyObj<PokedexService>;
  let effects: PokedexEffects;

  beforeEach(() => {
    actions$ = new Subject<Action>();
    service = jasmine.createSpyObj<PokedexService>('PokedexService', [
      'getPokemonList',
      'getPokemonDetails',
    ]);

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideMockActions(() => actions$),
        PokedexEffects,
        { provide: PokedexService, useValue: service },
      ],
    });
    effects = TestBed.inject(PokedexEffects);
  });

  it('loads the Pokemon list', async () => {
    const pokemon = [{ id: 25, name: 'Pikachu' }];
    service.getPokemonList.and.returnValue(of({ count: 1, next: null, previous: null, pokemon }));
    const result = firstValueFrom(effects.loadPokemonList$);

    actions$.next(PokedexActions.loadPokemonList());

    expect(await result).toEqual(PokedexActions.loadPokemonListSuccess({ pokemon }));
  });

  it('reports a list error', async () => {
    service.getPokemonList.and.returnValue(throwError(() => new Error('List failed')));
    const result = firstValueFrom(effects.loadPokemonList$);

    actions$.next(PokedexActions.loadPokemonList());

    expect(await result).toEqual(PokedexActions.loadPokemonListFailure({ error: 'List failed' }));
  });

  it('loads Pokemon details', async () => {
    const pokemon = {
      name: 'Pikachu',
      height: 4,
      weight: 60,
      sprite: null,
      types: ['electric'],
    };
    service.getPokemonDetails.and.returnValue(of(pokemon));
    const result = firstValueFrom(effects.loadPokemonDetails$);

    actions$.next(PokedexActions.loadPokemonDetails({ pokemonName: 'Pikachu' }));

    expect(await result).toEqual(PokedexActions.loadPokemonDetailsSuccess({ pokemon }));
  });

  it('reports an unexpected details error', async () => {
    service.getPokemonDetails.and.returnValue(throwError(() => 'failure'));
    const result = firstValueFrom(effects.loadPokemonDetails$);

    actions$.next(PokedexActions.loadPokemonDetails({ pokemonName: 'Pikachu' }));

    expect(await result).toEqual(
      PokedexActions.loadPokemonDetailsFailure({ error: 'Unexpected Pokédex error' }),
    );
  });
});
