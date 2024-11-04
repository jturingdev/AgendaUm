import { TestBed } from '@angular/core/testing';

import { UbsUrbanaCentroService } from './ubs-urbana-centro.service';

describe('UbsUrbanaCentroService', () => {
  let service: UbsUrbanaCentroService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UbsUrbanaCentroService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
