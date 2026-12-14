import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';

import { MainScreen } from './main-screen';
import { initialPokedexState } from './state/pokedex.reducer';

describe('MainScreen', () => {
  let component: MainScreen;
  let fixture: ComponentFixture<MainScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainScreen],
      providers: [
        provideMockStore({
          initialState: {
            pokedex: initialPokedexState,
          },
        }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MainScreen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
