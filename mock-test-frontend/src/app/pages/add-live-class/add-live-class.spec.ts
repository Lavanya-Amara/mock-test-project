import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddLiveClass } from './add-live-class';

describe('AddLiveClass', () => {
  let component: AddLiveClass;
  let fixture: ComponentFixture<AddLiveClass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddLiveClass],
    }).compileComponents();

    fixture = TestBed.createComponent(AddLiveClass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
