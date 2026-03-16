import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgDashboard } from './pg-dashboard';

describe('PgDashboard', () => {
  let component: PgDashboard;
  let fixture: ComponentFixture<PgDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PgDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(PgDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
