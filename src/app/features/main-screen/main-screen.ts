import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { List } from './list/list';
import { Info } from './info/info';
import { PokedexService } from '../../shared/services/pokedex.service';
import { Pokemon } from '../../shared/models/pokemon.model';
import { PokedexListItem } from '../../shared/models/pokedex.model';

@Component({
  selector: 'poke-main-screen',
  imports: [Info, List],
  templateUrl: './main-screen.html',
  styleUrl: './main-screen.scss',
})
export class MainScreen implements OnInit {
  private pokedexService = inject(PokedexService);

  pokemonList: WritableSignal<PokedexListItem[]> = signal([]);

  selectedPokemon: WritableSignal<Pokemon | null> = signal(null);

  ngOnInit(): void {
    this.loadPokemonList();
  }

  private loadPokemonList() {
    this.pokedexService.getPokemonList(0, 151).subscribe((data) => {
      this.pokemonList.update((value) => [...value, ...data.pokemon]);
    });
  }

  getPokemonDetails(pokemonName: string): void {
    if (this.selectedPokemon()?.name === pokemonName) {
      this.selectedPokemon.set(null);
      return;
    }
    this.pokedexService.getPokemonDetails(pokemonName).subscribe((data: Pokemon) => {
      this.selectedPokemon.set(data);
    });
  }
}
