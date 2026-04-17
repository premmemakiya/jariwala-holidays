import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DestinationTypeEditComponent } from './destination-type-edit.component';

describe('DestinationTypeEditComponent', () => {
  let component: DestinationTypeEditComponent;
  let fixture: ComponentFixture<DestinationTypeEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DestinationTypeEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DestinationTypeEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
