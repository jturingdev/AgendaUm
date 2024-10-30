import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatorioPatologiaComponent } from './relatorio-patologia.component';

describe('RelatorioPatologiaComponent', () => {
  let component: RelatorioPatologiaComponent;
  let fixture: ComponentFixture<RelatorioPatologiaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RelatorioPatologiaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RelatorioPatologiaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
