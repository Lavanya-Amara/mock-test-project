import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddQuestionPaper } from './add-question-paper';

describe('AddQuestionPaper', () => {
  let component: AddQuestionPaper;
  let fixture: ComponentFixture<AddQuestionPaper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddQuestionPaper],
    }).compileComponents();

    fixture = TestBed.createComponent(AddQuestionPaper);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
