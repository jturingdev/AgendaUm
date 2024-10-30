import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformarObitoComponent } from './informar-obito.component';

describe('InformarObitoComponent', () => {
  let component: InformarObitoComponent;
  let fixture: ComponentFixture<InformarObitoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformarObitoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformarObitoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
