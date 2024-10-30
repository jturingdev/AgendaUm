import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FarmaceuticoDashboardComponent } from './farmaceutico-dashboard.component';

describe('FarmaceuticoDashboardComponent', () => {
  let component: FarmaceuticoDashboardComponent;
  let fixture: ComponentFixture<FarmaceuticoDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FarmaceuticoDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FarmaceuticoDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
