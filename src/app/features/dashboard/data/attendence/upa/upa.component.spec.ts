import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpaComponent } from './upa.component';

describe('UpaComponent', () => {
  let component: UpaComponent;
  let fixture: ComponentFixture<UpaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
