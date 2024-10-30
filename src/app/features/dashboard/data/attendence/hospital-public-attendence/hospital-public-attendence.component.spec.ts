import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalPublicAttendenceComponent } from './hospital-public-attendence.component';

describe('HospitalPublicAttendenceComponent', () => {
  let component: HospitalPublicAttendenceComponent;
  let fixture: ComponentFixture<HospitalPublicAttendenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalPublicAttendenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HospitalPublicAttendenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
