import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CascadeselectComponent } from './cascadeselect.component';

describe('CascadeselectComponent', () => {
  let component: CascadeselectComponent;
  let fixture: ComponentFixture<CascadeselectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CascadeselectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CascadeselectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
