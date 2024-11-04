import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicaManageAppointmentsComponent } from './clinica-manage-appointments.component';

describe('ManageAppointmentsComponent', () => {
  let component: ClinicaManageAppointmentsComponent;
  let fixture: ComponentFixture<ClinicaManageAppointmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClinicaManageAppointmentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClinicaManageAppointmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
