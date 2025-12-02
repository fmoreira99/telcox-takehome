import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsumptionHistory } from './consumption-history';

describe('ConsumptionHistory', () => {
  let component: ConsumptionHistory;
  let fixture: ComponentFixture<ConsumptionHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsumptionHistory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsumptionHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
