import { Component, inject, OnInit } from '@angular/core';
import { List } from './list/list';
import { Info } from './info/info';
import { Store } from '@ngrx/store';
import { PokedexActions } from './state/pokedex.actions';
import { pokedexFeature, selectFilteredPokemonList } from './state/pokedex.reducer';

@Component({
  selector: 'poke-main-screen',
  imports: [Info, List],
  templateUrl: './main-screen.html',
  styleUrl: './main-screen.scss',
})
export class MainScreen implements OnInit {
  private readonly store = inject(Store);

  readonly pokemonList = this.store.selectSignal(selectFilteredPokemonList);
  readonly selectedPokemon = this.store.selectSignal(pokedexFeature.selectSelectedPokemon);
  readonly error = this.store.selectSignal(pokedexFeature.selectError);

  ngOnInit(): void {
    this.store.dispatch(PokedexActions.loadPokemonList());
  }

  getPokemonDetails(pokemonName: string): void {
    if (this.selectedPokemon()?.name === pokemonName) {
      this.store.dispatch(PokedexActions.clearSelectedPokemon());
      return;
    }
    this.store.dispatch(PokedexActions.loadPokemonDetails({ pokemonName }));
  }

  filterPokemonList(term: string): void {
    this.store.dispatch(PokedexActions.filterPokemonList({ term }));
  }
}
