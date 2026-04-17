import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HbtmComponent } from './hbtm.component';

describe('HbtmComponent', () => {
  let component: HbtmComponent;
  let fixture: ComponentFixture<HbtmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HbtmComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HbtmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
