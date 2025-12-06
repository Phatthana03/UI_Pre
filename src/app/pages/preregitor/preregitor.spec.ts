import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Preregitor } from './preregitor';

describe('Preregitor', () => {
  let component: Preregitor;
  let fixture: ComponentFixture<Preregitor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Preregitor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Preregitor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
