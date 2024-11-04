import { TestBed } from '@angular/core/testing';

import { UbsRuralService } from './ubs-rural.service';

describe('UbsRuralService', () => {
  let service: UbsRuralService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UbsRuralService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
