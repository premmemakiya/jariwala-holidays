import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateTermsComponent } from './create-terms.component';

describe('CreateTermsComponent', () => {
  let component: CreateTermsComponent;
  let fixture: ComponentFixture<CreateTermsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateTermsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateTermsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
