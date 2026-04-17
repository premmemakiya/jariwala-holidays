import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PricingTypeEditComponent } from './pricing-type-edit.component';

describe('PricingTypeEditComponent', () => {
  let component: PricingTypeEditComponent;
  let fixture: ComponentFixture<PricingTypeEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PricingTypeEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PricingTypeEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
