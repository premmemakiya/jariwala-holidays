import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionTypeEditComponent } from './transaction-type-edit.component';

describe('TransactionTypeEditComponent', () => {
  let component: TransactionTypeEditComponent;
  let fixture: ComponentFixture<TransactionTypeEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TransactionTypeEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionTypeEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
