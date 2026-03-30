import { TestBed } from '@angular/core/testing';

import { RegistarserviceService } from './registarservice.service';

describe('RegistarserviceService', () => {
  let service: RegistarserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegistarserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
