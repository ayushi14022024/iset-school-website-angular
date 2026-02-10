import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IsetConsultationComponent } from './iset-consultation.component';

describe('IsetConsultationComponent', () => {
  let component: IsetConsultationComponent;
  let fixture: ComponentFixture<IsetConsultationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IsetConsultationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IsetConsultationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
