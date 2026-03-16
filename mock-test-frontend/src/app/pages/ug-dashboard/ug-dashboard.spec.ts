import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UgDashboard } from './ug-dashboard';

describe('UgDashboard', () => {
  let component: UgDashboard;
  let fixture: ComponentFixture<UgDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UgDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(UgDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
