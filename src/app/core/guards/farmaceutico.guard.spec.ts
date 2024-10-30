import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { farmaceuticoGuard } from './farmaceutico.guard';

describe('farmaceuticoGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => farmaceuticoGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
