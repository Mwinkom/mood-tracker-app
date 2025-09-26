import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrendsCard } from './trends-card';

describe('TrendsCard', () => {
  let component: TrendsCard;
  let fixture: ComponentFixture<TrendsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrendsCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrendsCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
