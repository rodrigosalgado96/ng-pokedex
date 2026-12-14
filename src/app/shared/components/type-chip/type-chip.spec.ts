import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeChip } from './type-chip';

describe('TypeChip', () => {
  let component: TypeChip;
  let fixture: ComponentFixture<TypeChip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeChip],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(TypeChip);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('type', 'fire');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('returns the configured color and capitalized name', () => {
    expect(component.selectedColor()).toBe('#EE8130');
    expect(component.capitalizedName()).toBe('Fire');
  });

  it('uses fallback values for an unknown type', () => {
    fixture.componentRef.setInput('type', 'unknown');

    expect(component.selectedColor()).toBe('#000000');
    expect(component.capitalizedName()).toBe('Unknown');
  });
});
