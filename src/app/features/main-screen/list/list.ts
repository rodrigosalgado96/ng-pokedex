import { Component, input, output, signal } from '@angular/core';
import { PokedexListItem } from '../../../shared/models/pokedex.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'poke-list',
  imports: [CommonModule],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class List {
  pokemonList = input<PokedexListItem[]>();
  emitSelectedPokemon = output<string>();

  selectedPokemon = input<string | null>(null);

  formatId(id: number): string {
    return id.toString().padStart(3, '0');
  }

  selectPokemon(pokemon: PokedexListItem): void {
    this.emitSelectedPokemon.emit(pokemon.name);
  }
}
