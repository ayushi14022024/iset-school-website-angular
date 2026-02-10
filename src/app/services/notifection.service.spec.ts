import { TestBed } from '@angular/core/testing';

import { NotifectionService } from './notifection.service';

describe('NotifectionService', () => {
  let service: NotifectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotifectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
