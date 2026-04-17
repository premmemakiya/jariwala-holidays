import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoardingMasterEditComponent } from './boarding-master-edit.component';

describe('BoardingMasterEditComponent', () => {
  let component: BoardingMasterEditComponent;
  let fixture: ComponentFixture<BoardingMasterEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BoardingMasterEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BoardingMasterEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
