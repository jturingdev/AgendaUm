import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MultiaxisComponent } from './multiaxis.component';

describe('MultiaxisComponent', () => {
  let component: MultiaxisComponent;
  let fixture: ComponentFixture<MultiaxisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MultiaxisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MultiaxisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
