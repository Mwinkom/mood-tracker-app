import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AverageCard } from './average-card';

describe('AverageCard', () => {
  let component: AverageCard;
  let fixture: ComponentFixture<AverageCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AverageCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AverageCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
