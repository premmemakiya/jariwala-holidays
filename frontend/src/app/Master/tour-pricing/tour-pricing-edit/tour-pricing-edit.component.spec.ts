import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourPricingEditComponent } from './tour-pricing-edit.component';

describe('TourPricingEditComponent', () => {
  let component: TourPricingEditComponent;
  let fixture: ComponentFixture<TourPricingEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourPricingEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TourPricingEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
