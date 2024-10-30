import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopbarProfileComponent } from './topbar-profile.component';

describe('TopbarProfileComponent', () => {
  let component: TopbarProfileComponent;
  let fixture: ComponentFixture<TopbarProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopbarProfileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopbarProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
