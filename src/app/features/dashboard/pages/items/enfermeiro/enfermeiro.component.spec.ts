import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnfermeiroComponent } from './enfermeiro.component';

describe('EnfermeiroComponent', () => {
  let component: EnfermeiroComponent;
  let fixture: ComponentFixture<EnfermeiroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnfermeiroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnfermeiroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
