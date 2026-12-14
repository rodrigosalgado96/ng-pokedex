import { createFeature, createReducer, createSelector, on } from '@ngrx/store';
import { PokedexListItem } from '../../../shared/models/pokedex.model';
import { Pokemon } from '../../../shared/models/pokemon.model';
import { PokedexActions } from './pokedex.actions';

export interface PokedexState {
  pokemonList: PokedexListItem[];
  filterTerm: string;
  selectedPokemon: Pokemon | null;
  listLoading: boolean;
  detailsLoading: boolean;
  error: string | null;
}

export const initialPokedexState: PokedexState = {
  pokemonList: [],
  filterTerm: '',
  selectedPokemon: null,
  listLoading: false,
  detailsLoading: false,
  error: null,
};

export const pokedexFeature = createFeature({
  name: 'pokedex',
  reducer: createReducer(
    initialPokedexState,
    on(PokedexActions.loadPokemonList, (state) => ({
      ...state,
      listLoading: true,
      error: null,
    })),
    on(PokedexActions.loadPokemonListSuccess, (state, { pokemon }) => ({
      ...state,
      pokemonList: pokemon,
      listLoading: false,
    })),
    on(PokedexActions.loadPokemonListFailure, (state, { error }) => ({
      ...state,
      listLoading: false,
      error,
    })),

    on(PokedexActions.filterPokemonList, (state, { term }) => ({
      ...state,
      filterTerm: term.trim().toLowerCase(),
    })),

    on(PokedexActions.loadPokemonDetails, (state) => ({
      ...state,
      detailsLoading: true,
      error: null,
    })),
    on(PokedexActions.loadPokemonDetailsSuccess, (state, { pokemon }) => ({
      ...state,
      selectedPokemon: pokemon,
      detailsLoading: false,
    })),
    on(PokedexActions.loadPokemonDetailsFailure, (state, { error }) => ({
      ...state,
      detailsLoading: false,
      error,
    })),
    on(PokedexActions.clearSelectedPokemon, (state) => ({
      ...state,
      selectedPokemon: null,
    })),
  ),
});

export const selectFilteredPokemonList = createSelector(
  pokedexFeature.selectPokemonList,
  pokedexFeature.selectFilterTerm,
  (pokemonList, filterTerm) =>
    pokemonList.filter(({ name }) => name.toLowerCase().includes(filterTerm)),
);
