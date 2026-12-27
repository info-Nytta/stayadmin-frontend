import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArrivalCard } from './arrival-card';

describe('ArrivalCard', () => {
  let component: ArrivalCard;
  let fixture: ComponentFixture<ArrivalCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArrivalCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ArrivalCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
