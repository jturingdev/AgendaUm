import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PacientevipDashboardComponent } from './pacientevip-dashboard.component';

describe('PacientevipDashboardComponent', () => {
  let component: PacientevipDashboardComponent;
  let fixture: ComponentFixture<PacientevipDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PacientevipDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PacientevipDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
