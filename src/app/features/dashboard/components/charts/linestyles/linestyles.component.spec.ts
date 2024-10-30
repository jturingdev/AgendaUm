import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinestylesComponent } from './linestyles.component';

describe('LinestylesComponent', () => {
  let component: LinestylesComponent;
  let fixture: ComponentFixture<LinestylesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinestylesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LinestylesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
