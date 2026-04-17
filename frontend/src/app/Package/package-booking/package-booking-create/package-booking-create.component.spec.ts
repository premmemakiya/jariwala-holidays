import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageBookingCreateComponent } from './package-booking-create.component';

describe('PackageBookingCreateComponent', () => {
  let component: PackageBookingCreateComponent;
  let fixture: ComponentFixture<PackageBookingCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackageBookingCreateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageBookingCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
