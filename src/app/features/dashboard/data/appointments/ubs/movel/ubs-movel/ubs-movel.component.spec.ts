import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UbsMovelComponent } from './ubs-movel.component';

describe('UbsMovelComponent', () => {
  let component: UbsMovelComponent;
  let fixture: ComponentFixture<UbsMovelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UbsMovelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UbsMovelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
