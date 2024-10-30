import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnfermeiroDashboardComponent } from './enfermeiro-dashboard.component';

describe('EnfermeiroDashboardComponent', () => {
  let component: EnfermeiroDashboardComponent;
  let fixture: ComponentFixture<EnfermeiroDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnfermeiroDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnfermeiroDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
