import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourPricingListComponent } from './tour-pricing-list.component';

describe('TourPricingListComponent', () => {
  let component: TourPricingListComponent;
  let fixture: ComponentFixture<TourPricingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourPricingListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TourPricingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
