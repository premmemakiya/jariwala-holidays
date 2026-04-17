import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageIternaryComponent } from './package-iternary.component';

describe('PackageIternaryComponent', () => {
  let component: PackageIternaryComponent;
  let fixture: ComponentFixture<PackageIternaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackageIternaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageIternaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
