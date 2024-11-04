import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalPublicGeralComponent } from './hospital-public-geral.component';

describe('HospitalPublicGeralComponent', () => {
  let component: HospitalPublicGeralComponent;
  let fixture: ComponentFixture<HospitalPublicGeralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalPublicGeralComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HospitalPublicGeralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
