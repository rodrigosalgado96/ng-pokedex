import { PokedexActions } from './pokedex.actions';
import { initialPokedexState, pokedexFeature, selectFilteredPokemonList } from './pokedex.reducer';

describe('Pokedex reducer', () => {
  it('stores the Pokemon list after a successful load', () => {
    const pokemon = [{ id: 25, name: 'Pikachu' }];

    const state = pokedexFeature.reducer(
      initialPokedexState,
      PokedexActions.loadPokemonListSuccess({ pokemon }),
    );

    expect(state.pokemonList).toEqual(pokemon);
    expect(state.listLoading).toBeFalse();
  });

  it('stores a request error without clearing the current list', () => {
    const currentState = {
      ...initialPokedexState,
      pokemonList: [{ id: 25, name: 'Pikachu' }],
    };

    const state = pokedexFeature.reducer(
      currentState,
      PokedexActions.loadPokemonListFailure({ error: 'Request failed' }),
    );

    expect(state.pokemonList).toEqual(currentState.pokemonList);
    expect(state.error).toBe('Request failed');
  });

  it('filters the Pokemon list using the stored term', () => {
    const state = pokedexFeature.reducer(
      {
        ...initialPokedexState,
        pokemonList: [
          { id: 25, name: 'Pikachu' },
          { id: 1, name: 'Bulbasaur' },
        ],
      },
      PokedexActions.filterPokemonList({ term: '  PIKA  ' }),
    );

    expect(state.filterTerm).toBe('pika');
    expect(selectFilteredPokemonList.projector(state.pokemonList, state.filterTerm)).toEqual([
      { id: 25, name: 'Pikachu' },
    ]);
  });
});
