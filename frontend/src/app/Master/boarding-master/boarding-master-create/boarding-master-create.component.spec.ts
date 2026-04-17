import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoardingMasterCreateComponent } from './boarding-master-create.component';

describe('BoardingMasterCreateComponent', () => {
  let component: BoardingMasterCreateComponent;
  let fixture: ComponentFixture<BoardingMasterCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BoardingMasterCreateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BoardingMasterCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
