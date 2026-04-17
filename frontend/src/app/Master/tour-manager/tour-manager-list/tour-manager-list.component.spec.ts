import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourManagerListComponent } from './tour-manager-list.component';

describe('TourManagerListComponent', () => {
  let component: TourManagerListComponent;
  let fixture: ComponentFixture<TourManagerListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourManagerListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TourManagerListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
