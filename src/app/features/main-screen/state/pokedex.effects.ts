import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { PokedexService } from '../../../shared/services/pokedex.service';
import { PokedexActions } from './pokedex.actions';

@Injectable()
export class PokedexEffects {
  private readonly actions$ = inject(Actions);
  private readonly pokedexService = inject(PokedexService);

  loadPokemonList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PokedexActions.loadPokemonList),
      switchMap(() =>
        this.pokedexService.getPokemonList(0, 151).pipe(
          map(({ pokemon }) => PokedexActions.loadPokemonListSuccess({ pokemon })),
          catchError((error: unknown) =>
            of(PokedexActions.loadPokemonListFailure({ error: this.getErrorMessage(error) })),
          ),
        ),
      ),
    ),
  );

  loadPokemonDetails$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PokedexActions.loadPokemonDetails),
      switchMap(({ pokemonName }) =>
        this.pokedexService.getPokemonDetails(pokemonName).pipe(
          map((pokemon) => PokedexActions.loadPokemonDetailsSuccess({ pokemon })),
          catchError((error: unknown) =>
            of(PokedexActions.loadPokemonDetailsFailure({ error: this.getErrorMessage(error) })),
          ),
        ),
      ),
    ),
  );

  private getErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : 'Unexpected Pokédex error';
  }
}
