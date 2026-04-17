import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TMReportComponent } from './tm-report.component';

describe('TMReportComponent', () => {
  let component: TMReportComponent;
  let fixture: ComponentFixture<TMReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TMReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TMReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
