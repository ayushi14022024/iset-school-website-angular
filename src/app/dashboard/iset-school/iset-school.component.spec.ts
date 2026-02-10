import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ISETSchoolComponent } from './iset-school.component';

describe('ISETSchoolComponent', () => {
  let component: ISETSchoolComponent;
  let fixture: ComponentFixture<ISETSchoolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ISETSchoolComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ISETSchoolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
