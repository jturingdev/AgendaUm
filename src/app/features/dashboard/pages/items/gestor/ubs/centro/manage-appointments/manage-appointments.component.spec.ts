import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UbsCentroManageAppointmentsComponent } from './ubs-centro-manage-appointments.component';

describe('ManageAppointmentsComponent', () => {
  let component: UbsCentroManageAppointmentsComponent;
  let fixture: ComponentFixture<UbsCentroManageAppointmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UbsCentroManageAppointmentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UbsCentroManageAppointmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
