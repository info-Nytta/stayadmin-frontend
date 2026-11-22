import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StayEditPage } from './stay-edit-page';

describe('StayEditPage', () => {
  let component: StayEditPage;
  let fixture: ComponentFixture<StayEditPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StayEditPage],
    }).compileComponents();

    fixture = TestBed.createComponent(StayEditPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
