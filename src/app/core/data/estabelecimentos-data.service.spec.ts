import { TestBed } from '@angular/core/testing';

import { EstabelecimentosDataService } from './estabelecimentos-data.service';

describe('EstabelecimentosDataService', () => {
  let service: EstabelecimentosDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EstabelecimentosDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
