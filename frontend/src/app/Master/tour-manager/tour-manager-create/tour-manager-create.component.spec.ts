import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourManagerCreateComponent } from './tour-manager-create.component';

describe('TourManagerCreateComponent', () => {
  let component: TourManagerCreateComponent;
  let fixture: ComponentFixture<TourManagerCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourManagerCreateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TourManagerCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
