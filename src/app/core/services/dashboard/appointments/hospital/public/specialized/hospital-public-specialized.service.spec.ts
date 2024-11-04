import { TestBed } from '@angular/core/testing';

import { HospitalPublicSpecializedService } from './hospital-public-specialized.service';

describe('HospitalPublicSpecializedService', () => {
  let service: HospitalPublicSpecializedService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HospitalPublicSpecializedService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
