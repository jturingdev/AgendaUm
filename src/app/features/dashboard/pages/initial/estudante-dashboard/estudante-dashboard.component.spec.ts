import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstudanteDashboardComponent } from './estudante-dashboard.component';

describe('EstudanteDashboardComponent', () => {
  let component: EstudanteDashboardComponent;
  let fixture: ComponentFixture<EstudanteDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstudanteDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstudanteDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
