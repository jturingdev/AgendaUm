import { TestBed } from '@angular/core/testing';

import { HospitalPublicGeralService } from './hospital-public-geral.service';

describe('HospitalPublicGeralService', () => {
  let service: HospitalPublicGeralService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HospitalPublicGeralService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
