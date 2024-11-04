import { TestBed } from '@angular/core/testing';

import { UbsUrbanaBairroService } from './ubs-urbana-bairro.service';

describe('UbsUrbanaBairroService', () => {
  let service: UbsUrbanaBairroService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UbsUrbanaBairroService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
