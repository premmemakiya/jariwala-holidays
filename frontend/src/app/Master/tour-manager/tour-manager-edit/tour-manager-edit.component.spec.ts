import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourManagerEditComponent } from './tour-manager-edit.component';

describe('TourManagerEditComponent', () => {
  let component: TourManagerEditComponent;
  let fixture: ComponentFixture<TourManagerEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourManagerEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TourManagerEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
