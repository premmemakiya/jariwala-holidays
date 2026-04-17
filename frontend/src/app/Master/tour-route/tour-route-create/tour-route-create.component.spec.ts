import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourRouteCreateComponent } from './tour-route-create.component';

describe('TourRouteCreateComponent', () => {
  let component: TourRouteCreateComponent;
  let fixture: ComponentFixture<TourRouteCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourRouteCreateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TourRouteCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
