import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { estudanteGuard } from './estudante.guard';

describe('estudanteGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => estudanteGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
