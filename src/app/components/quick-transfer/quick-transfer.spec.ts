import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuickTransfer } from './quick-transfer';

describe('QuickTransfer', () => {
  let component: QuickTransfer;
  let fixture: ComponentFixture<QuickTransfer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuickTransfer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuickTransfer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
