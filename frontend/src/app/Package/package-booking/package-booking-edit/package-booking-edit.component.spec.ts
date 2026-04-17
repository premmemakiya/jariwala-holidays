import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageBookingEditComponent } from './package-booking-edit.component';

describe('PackageBookingEditComponent', () => {
  let component: PackageBookingEditComponent;
  let fixture: ComponentFixture<PackageBookingEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackageBookingEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageBookingEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
