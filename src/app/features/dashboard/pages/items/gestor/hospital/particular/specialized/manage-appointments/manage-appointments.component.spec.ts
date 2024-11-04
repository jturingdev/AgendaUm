import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalParticularSpecializedManageAppointmentsComponent } from './hospital-particular-specialized-manage-appointments.component';

describe('ManageAppointmentsComponent', () => {
  let component: HospitalParticularSpecializedManageAppointmentsComponent;
  let fixture: ComponentFixture<HospitalParticularSpecializedManageAppointmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalParticularSpecializedManageAppointmentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HospitalParticularSpecializedManageAppointmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
