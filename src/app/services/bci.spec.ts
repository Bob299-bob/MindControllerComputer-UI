import { TestBed } from '@angular/core/testing';

import { Bci } from './bci';

describe('Bci', () => {
  let service: Bci;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bci);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
