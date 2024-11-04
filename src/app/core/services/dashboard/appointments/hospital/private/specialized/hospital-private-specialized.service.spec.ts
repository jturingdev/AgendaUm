import { TestBed } from '@angular/core/testing';

import { HospitalPrivateSpecializedService } from './hospital-private-specialized.service';

describe('HospitalPrivateSpecializedService', () => {
  let service: HospitalPrivateSpecializedService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HospitalPrivateSpecializedService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
