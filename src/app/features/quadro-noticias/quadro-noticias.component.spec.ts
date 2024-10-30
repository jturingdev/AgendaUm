import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuadroNoticiasComponent } from './quadro-noticias.component';

describe('QuadroNoticiasComponent', () => {
  let component: QuadroNoticiasComponent;
  let fixture: ComponentFixture<QuadroNoticiasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuadroNoticiasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuadroNoticiasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
