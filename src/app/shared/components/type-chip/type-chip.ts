import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { capitalizeFirstLetter } from '../../utils/case.utils';

@Component({
  selector: 'poke-type-chip',
  imports: [CommonModule],
  templateUrl: './type-chip.html',
  styleUrl: './type-chip.scss',
})
export class TypeChip {
  type = input<string>('');

  private readonly typeColors: Record<string, string> = {
    normal: '#A8A77A',
    fire: '#EE8130',
    water: '#6390F0',
    electric: '#F7D000',
    grass: '#7AC74C',
    ice: '#96D9D6',
    fighting: '#C22E28',
    poison: '#A33EA1',
    ground: '#E2BF65',
    flying: '#A98FF3',
    psychic: '#F366B5',
    bug: '#A8B820',
    rock: '#B69E31',
    ghost: '#735797',
    dragon: '#6F35FC',
    dark: '#707070',
    steel: '#B7B7CE',
    fairy: '#D685AD',
  };

  selectedColor = computed(() => this.typeColors[this.type()] || '#000000');
  capitalizedName = computed(() => capitalizeFirstLetter(this.type()));
}
