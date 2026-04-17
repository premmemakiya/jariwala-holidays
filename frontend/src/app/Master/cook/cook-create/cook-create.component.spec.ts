import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CookCreateComponent } from './cook-create.component';

describe('CookCreateComponent', () => {
  let component: CookCreateComponent;
  let fixture: ComponentFixture<CookCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CookCreateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CookCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
