import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DestinationTypeCreateComponent } from './destination-type-create.component';

describe('DestinationTypeCreateComponent', () => {
  let component: DestinationTypeCreateComponent;
  let fixture: ComponentFixture<DestinationTypeCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DestinationTypeCreateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DestinationTypeCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
