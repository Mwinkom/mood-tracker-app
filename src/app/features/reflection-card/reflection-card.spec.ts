import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReflectionCard } from './reflection-card';

describe('ReflectionCard', () => {
  let component: ReflectionCard;
  let fixture: ComponentFixture<ReflectionCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReflectionCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReflectionCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
