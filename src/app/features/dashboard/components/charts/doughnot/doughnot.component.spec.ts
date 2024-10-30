import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoughnotComponent } from './doughnot.component';

describe('DoughnotComponent', () => {
  let component: DoughnotComponent;
  let fixture: ComponentFixture<DoughnotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoughnotComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoughnotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
