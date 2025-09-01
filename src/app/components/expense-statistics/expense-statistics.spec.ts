import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseStatistics } from './expense-statistics';

describe('ExpenseStatistics', () => {
  let component: ExpenseStatistics;
  let fixture: ComponentFixture<ExpenseStatistics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseStatistics]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpenseStatistics);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
