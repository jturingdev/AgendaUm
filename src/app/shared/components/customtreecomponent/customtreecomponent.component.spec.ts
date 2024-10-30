import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomtreecomponentComponent } from './customtreecomponent.component';

describe('CustomtreecomponentComponent', () => {
  let component: CustomtreecomponentComponent;
  let fixture: ComponentFixture<CustomtreecomponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomtreecomponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomtreecomponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
