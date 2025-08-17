import { TestBed } from '@angular/core/testing';

import { SEmployee } from './semployee';

describe('SEmployee', () => {
  let service: SEmployee;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SEmployee);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
