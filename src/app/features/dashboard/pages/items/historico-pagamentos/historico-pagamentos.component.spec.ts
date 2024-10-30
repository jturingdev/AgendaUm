import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoricoPagamentosComponent } from './historico-pagamentos.component';

describe('HistoricoPagamentosComponent', () => {
  let component: HistoricoPagamentosComponent;
  let fixture: ComponentFixture<HistoricoPagamentosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoricoPagamentosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoricoPagamentosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
