import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourPricingCreateComponent } from './tour-pricing-create.component';

describe('TourPricingCreateComponent', () => {
  let component: TourPricingCreateComponent;
  let fixture: ComponentFixture<TourPricingCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourPricingCreateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TourPricingCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
