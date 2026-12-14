import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedLabel } from './red-label';

describe('RedLabel', () => {
  let component: RedLabel;
  let fixture: ComponentFixture<RedLabel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedLabel],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(RedLabel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
