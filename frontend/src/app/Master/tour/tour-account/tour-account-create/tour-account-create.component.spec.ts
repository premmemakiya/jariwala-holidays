import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourAccountCreateComponent } from './tour-account-create.component';

describe('TourAccountCreateComponent', () => {
  let component: TourAccountCreateComponent;
  let fixture: ComponentFixture<TourAccountCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourAccountCreateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TourAccountCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
