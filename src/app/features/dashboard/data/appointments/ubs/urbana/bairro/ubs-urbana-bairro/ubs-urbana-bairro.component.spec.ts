import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UbsUrbanaBairroComponent } from './ubs-urbana-bairro.component';

describe('UbsUrbanaBairroComponent', () => {
  let component: UbsUrbanaBairroComponent;
  let fixture: ComponentFixture<UbsUrbanaBairroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UbsUrbanaBairroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UbsUrbanaBairroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
