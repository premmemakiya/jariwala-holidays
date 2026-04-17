import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PricingTypeCreateComponent } from './pricing-type-create.component';

describe('PricingTypeCreateComponent', () => {
  let component: PricingTypeCreateComponent;
  let fixture: ComponentFixture<PricingTypeCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PricingTypeCreateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PricingTypeCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
