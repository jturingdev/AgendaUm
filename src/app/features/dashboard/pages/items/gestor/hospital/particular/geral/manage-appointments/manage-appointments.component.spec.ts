import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalParticularGeralManageAppointmentsComponent } from './hospital-particular-geral-manage-appointments.component';

describe('ManageAppointmentsComponent', () => {
  let component: HospitalParticularGeralManageAppointmentsComponent;
  let fixture: ComponentFixture<HospitalParticularGeralManageAppointmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalParticularGeralManageAppointmentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HospitalParticularGeralManageAppointmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
