import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { contadorGuard } from './contador.guard';

describe('contadorGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => contadorGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
