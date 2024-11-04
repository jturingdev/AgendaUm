import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalPrivateGeralComponent } from './hospital-private-geral.component';

describe('HospitalPrivateGeralComponent', () => {
  let component: HospitalPrivateGeralComponent;
  let fixture: ComponentFixture<HospitalPrivateGeralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalPrivateGeralComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HospitalPrivateGeralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
