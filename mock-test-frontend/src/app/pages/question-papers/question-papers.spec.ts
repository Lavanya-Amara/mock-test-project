import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionPapers } from './question-papers';

describe('QuestionPapers', () => {
  let component: QuestionPapers;
  let fixture: ComponentFixture<QuestionPapers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionPapers],
    }).compileComponents();

    fixture = TestBed.createComponent(QuestionPapers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
