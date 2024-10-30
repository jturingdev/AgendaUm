import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformarNascimentoComponent } from './informar-nascimento.component';

describe('InformarNascimentoComponent', () => {
  let component: InformarNascimentoComponent;
  let fixture: ComponentFixture<InformarNascimentoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformarNascimentoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformarNascimentoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
