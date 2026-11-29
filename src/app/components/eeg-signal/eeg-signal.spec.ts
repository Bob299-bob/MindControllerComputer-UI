import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EegSignal } from './eeg-signal';

describe('EegSignal', () => {
  let component: EegSignal;
  let fixture: ComponentFixture<EegSignal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EegSignal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EegSignal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
