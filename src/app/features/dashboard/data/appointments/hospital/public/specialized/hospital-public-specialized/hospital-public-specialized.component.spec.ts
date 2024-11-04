import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalPublicSpecializedComponent } from './hospital-public-specialized.component';

describe('HospitalPublicSpecializedComponent', () => {
  let component: HospitalPublicSpecializedComponent;
  let fixture: ComponentFixture<HospitalPublicSpecializedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalPublicSpecializedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HospitalPublicSpecializedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
