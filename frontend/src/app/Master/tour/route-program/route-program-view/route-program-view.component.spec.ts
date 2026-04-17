import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RouteProgramViewComponent } from './route-program-view.component';

describe('RouteProgramViewComponent', () => {
  let component: RouteProgramViewComponent;
  let fixture: ComponentFixture<RouteProgramViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RouteProgramViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RouteProgramViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
