import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PacientevipComponent } from './pacientevip.component';

describe('PacientevipComponent', () => {
  let component: PacientevipComponent;
  let fixture: ComponentFixture<PacientevipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PacientevipComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PacientevipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
