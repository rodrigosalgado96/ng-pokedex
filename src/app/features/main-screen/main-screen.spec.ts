import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';

import { MainScreen } from './main-screen';
import { initialPokedexState, pokedexFeature } from './state/pokedex.reducer';
import { PokedexActions } from './state/pokedex.actions';

describe('MainScreen', () => {
  let component: MainScreen;
  let fixture: ComponentFixture<MainScreen>;
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainScreen],
      providers: [
        provideZonelessChangeDetection(),
        provideMockStore({
          initialState: {
            pokedex: initialPokedexState,
          },
        }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MainScreen);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('dispatches list, details, and filter actions', () => {
    store.overrideSelector(pokedexFeature.selectSelectedPokemon, null);
    store.refreshState();
    spyOn(store, 'dispatch');

    component.ngOnInit();
    component.getPokemonDetails('Pikachu');
    component.filterPokemonList('pika');

    expect(store.dispatch).toHaveBeenCalledWith(PokedexActions.loadPokemonList());
    expect(store.dispatch).toHaveBeenCalledWith(
      PokedexActions.loadPokemonDetails({ pokemonName: 'Pikachu' }),
    );
    expect(store.dispatch).toHaveBeenCalledWith(PokedexActions.filterPokemonList({ term: 'pika' }));
  });

  it('clears the selected Pokemon when it is selected again', () => {
    store.overrideSelector(pokedexFeature.selectSelectedPokemon, {
      name: 'Pikachu',
      height: 4,
      weight: 60,
      sprite: null,
      types: ['electric'],
    });
    store.refreshState();
    spyOn(store, 'dispatch');

    component.getPokemonDetails('Pikachu');

    expect(store.dispatch).toHaveBeenCalledWith(PokedexActions.clearSelectedPokemon());
  });
});
