import { TestBed } from '@angular/core/testing';

import { HospitalPrivateGeralService } from './hospital-private-geral.service';

describe('HospitalPrivateGeralService', () => {
  let service: HospitalPrivateGeralService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HospitalPrivateGeralService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
