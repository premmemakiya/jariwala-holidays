import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourTypeEditComponent } from './tour-type-edit.component';

describe('TourTypeEditComponent', () => {
  let component: TourTypeEditComponent;
  let fixture: ComponentFixture<TourTypeEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourTypeEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TourTypeEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
