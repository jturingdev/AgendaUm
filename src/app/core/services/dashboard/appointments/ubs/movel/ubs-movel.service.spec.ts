import { TestBed } from '@angular/core/testing';

import { UbsMovelService } from './ubs-movel.service';

describe('UbsMovelService', () => {
  let service: UbsMovelService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UbsMovelService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
