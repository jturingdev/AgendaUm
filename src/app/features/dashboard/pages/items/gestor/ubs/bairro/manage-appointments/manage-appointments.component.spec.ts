import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UbsBairroManageAppointmentsComponent } from './ubs-bairro-manage-appointments.component';

describe('ManageAppointmentsComponent', () => {
  let component: UbsBairroManageAppointmentsComponent;
  let fixture: ComponentFixture<UbsBairroManageAppointmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UbsBairroManageAppointmentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UbsBairroManageAppointmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
