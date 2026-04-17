import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageRatesComponent } from './package-rates.component';

describe('PackageRatesComponent', () => {
  let component: PackageRatesComponent;
  let fixture: ComponentFixture<PackageRatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackageRatesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageRatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
