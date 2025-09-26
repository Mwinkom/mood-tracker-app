import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SleepCard } from './sleep-card';

describe('SleepCard', () => {
  let component: SleepCard;
  let fixture: ComponentFixture<SleepCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SleepCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SleepCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
