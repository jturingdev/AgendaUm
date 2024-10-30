import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { medicosGuard } from './medicos.guard';

describe('medicosGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => medicosGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
