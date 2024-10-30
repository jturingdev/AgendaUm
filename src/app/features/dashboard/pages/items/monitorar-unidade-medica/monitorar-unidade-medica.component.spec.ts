import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonitorarUnidadeMedicaComponent } from './monitorar-unidade-medica.component';

describe('MonitorarUnidadeMedicaComponent', () => {
  let component: MonitorarUnidadeMedicaComponent;
  let fixture: ComponentFixture<MonitorarUnidadeMedicaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorarUnidadeMedicaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonitorarUnidadeMedicaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
