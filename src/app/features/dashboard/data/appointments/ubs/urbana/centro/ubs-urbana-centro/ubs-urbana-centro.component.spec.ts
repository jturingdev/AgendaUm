import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UbsUrbanaCentroComponent } from './ubs-urbana-centro.component';

describe('UbsUrbanaCentroComponent', () => {
  let component: UbsUrbanaCentroComponent;
  let fixture: ComponentFixture<UbsUrbanaCentroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UbsUrbanaCentroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UbsUrbanaCentroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
