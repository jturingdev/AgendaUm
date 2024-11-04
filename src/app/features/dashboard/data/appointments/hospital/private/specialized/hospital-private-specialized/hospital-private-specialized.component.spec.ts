import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalPrivateSpecializedComponent } from './hospital-private-specialized.component';

describe('HospitalPrivateSpecializedComponent', () => {
  let component: HospitalPrivateSpecializedComponent;
  let fixture: ComponentFixture<HospitalPrivateSpecializedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalPrivateSpecializedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HospitalPrivateSpecializedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
