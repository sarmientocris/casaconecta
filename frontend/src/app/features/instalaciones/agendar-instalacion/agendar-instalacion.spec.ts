import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgendarInstalacion } from './agendar-instalacion';

describe('AgendarInstalacion', () => {
  let component: AgendarInstalacion;
  let fixture: ComponentFixture<AgendarInstalacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendarInstalacion],
    }).compileComponents();

    fixture = TestBed.createComponent(AgendarInstalacion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
