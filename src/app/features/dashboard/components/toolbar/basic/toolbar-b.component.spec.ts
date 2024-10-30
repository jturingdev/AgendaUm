import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToolbarBComponent } from './toolbar-b.component';

describe('ToolbarB', () => {
  let component: ToolbarBComponent;
  let fixture: ComponentFixture<ToolbarBComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToolbarBComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToolbarBComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
