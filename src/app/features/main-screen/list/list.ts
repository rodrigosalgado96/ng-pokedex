import { Component, input, output, signal } from '@angular/core';
import { PokedexListItem } from '../../../shared/models/pokedex.model';
import { CommonModule } from '@angular/common';
import { RedLabel } from '../../../shared/components/red-label/red-label';

@Component({
  selector: 'poke-list',
  imports: [CommonModule, RedLabel],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class List {
  pokemonList = input<PokedexListItem[]>();
  emitSelectedPokemon = output<string>();
  emiteSearchTerm = output<string>();

  selectedPokemon = input<string | null>(null);

  formatId(id: number): string {
    return id.toString().padStart(3, '0');
  }

  selectPokemon(pokemon: PokedexListItem): void {
    this.emitSelectedPokemon.emit(pokemon.name);
  }

  onSearch(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    const searchTerm = inputElement.value.toLowerCase();

    this.emiteSearchTerm.emit(searchTerm);
  }
}
