import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { List } from './list';

describe('List', () => {
  let component: List;
  let fixture: ComponentFixture<List>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [List],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(List);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('formats ids and emits a selected Pokemon', () => {
    let selectedName = '';
    component.emitSelectedPokemon.subscribe((name) => (selectedName = name));

    expect(component.formatId(25)).toBe('025');
    component.selectPokemon({ id: 25, name: 'Pikachu' });
    expect(selectedName).toBe('Pikachu');
  });

  it('emits a normalized search term', () => {
    let searchTerm = '';
    component.emiteSearchTerm.subscribe((term) => (searchTerm = term));
    const input = document.createElement('input');
    input.value = 'PIKA';

    component.onSearch({ target: input } as unknown as Event);

    expect(searchTerm).toBe('pika');
  });
});
