import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PricingTypeListComponent } from './pricing-type-list.component';

describe('PricingTypeListComponent', () => {
  let component: PricingTypeListComponent;
  let fixture: ComponentFixture<PricingTypeListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PricingTypeListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PricingTypeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
