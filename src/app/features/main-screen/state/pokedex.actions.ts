import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { PokedexListItem } from '../../../shared/models/pokedex.model';
import { Pokemon } from '../../../shared/models/pokemon.model';

export const PokedexActions = createActionGroup({
  source: 'Pokedex',
  events: {
    'Load Pokemon List': emptyProps(),
    'Load Pokemon List Success': props<{ pokemon: PokedexListItem[] }>(),
    'Load Pokemon List Failure': props<{ error: string }>(),
    'Filter Pokemon List': props<{ term: string }>(),
    'Load Pokemon Details': props<{ pokemonName: string }>(),
    'Load Pokemon Details Success': props<{ pokemon: Pokemon }>(),
    'Load Pokemon Details Failure': props<{ error: string }>(),
    'Clear Selected Pokemon': emptyProps(),
  },
});
