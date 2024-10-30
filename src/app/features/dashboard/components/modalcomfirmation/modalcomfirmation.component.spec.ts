import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalcomfirmationComponent } from './modalcomfirmation.component';

describe('ModalcomfirmationComponent', () => {
  let component: ModalcomfirmationComponent;
  let fixture: ComponentFixture<ModalcomfirmationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalcomfirmationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalcomfirmationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
