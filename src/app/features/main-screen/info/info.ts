import { Component, input } from '@angular/core';
import { RedLabel } from '../../../shared/components/red-label/red-label';
import { Pokemon } from '../../../shared/models/pokemon.model';
import { TypeChip } from '../../../shared/components/type-chip/type-chip';

@Component({
  selector: 'poke-info',
  imports: [RedLabel, TypeChip],
  templateUrl: './info.html',
  styleUrl: './info.scss',
})
export class Info {
  pokemon = input.required<Pokemon | null>();
}
