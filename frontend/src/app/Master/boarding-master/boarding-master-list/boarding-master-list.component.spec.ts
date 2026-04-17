import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoardingMasterListComponent } from './boarding-master-list.component';

describe('BoardingMasterListComponent', () => {
  let component: BoardingMasterListComponent;
  let fixture: ComponentFixture<BoardingMasterListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BoardingMasterListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BoardingMasterListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
