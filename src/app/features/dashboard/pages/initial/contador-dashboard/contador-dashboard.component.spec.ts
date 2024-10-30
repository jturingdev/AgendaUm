import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContadorDashboardComponent } from './contador-dashboard.component';

describe('ContadorDashboardComponent', () => {
  let component: ContadorDashboardComponent;
  let fixture: ComponentFixture<ContadorDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContadorDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContadorDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
