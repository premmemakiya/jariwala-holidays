import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageBookingDetailComponent } from './package-booking-detail.component';

describe('PackageBookingDetailComponent', () => {
  let component: PackageBookingDetailComponent;
  let fixture: ComponentFixture<PackageBookingDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackageBookingDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageBookingDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
