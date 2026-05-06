import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Auti } from './auti';

describe('Auti', () => {
  let component: Auti;
  let fixture: ComponentFixture<Auti>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Auti],
    }).compileComponents();

    fixture = TestBed.createComponent(Auti);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
