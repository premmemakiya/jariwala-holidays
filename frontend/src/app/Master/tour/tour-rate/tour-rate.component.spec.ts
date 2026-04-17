import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourRateComponent } from './tour-rate.component';

describe('TourRateComponent', () => {
  let component: TourRateComponent;
  let fixture: ComponentFixture<TourRateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourRateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TourRateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
