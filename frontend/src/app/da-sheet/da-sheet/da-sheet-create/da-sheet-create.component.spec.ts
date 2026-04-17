import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DaSheetCreateComponent } from './da-sheet-create.component';

describe('DaSheetCreateComponent', () => {
  let component: DaSheetCreateComponent;
  let fixture: ComponentFixture<DaSheetCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DaSheetCreateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DaSheetCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
