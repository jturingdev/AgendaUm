import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BancoSangueComponent } from './banco-sangue.component';

describe('BancoSangueComponent', () => {
  let component: BancoSangueComponent;
  let fixture: ComponentFixture<BancoSangueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BancoSangueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BancoSangueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
