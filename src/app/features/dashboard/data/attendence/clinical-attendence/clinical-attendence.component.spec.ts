import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicalAttendenceComponent } from './clinical-attendence.component';

describe('ClinicalAttendenceComponent', () => {
  let component: ClinicalAttendenceComponent;
  let fixture: ComponentFixture<ClinicalAttendenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClinicalAttendenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClinicalAttendenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
