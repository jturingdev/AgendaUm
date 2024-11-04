import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UbsRuralComponent } from './ubs-rural.component';

describe('UbsRuralComponent', () => {
  let component: UbsRuralComponent;
  let fixture: ComponentFixture<UbsRuralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UbsRuralComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UbsRuralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
