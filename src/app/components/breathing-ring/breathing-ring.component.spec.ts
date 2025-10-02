import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreathingRingComponent } from './breathing-ring.component';

describe('BreathingRingComponent', () => {
  let component: BreathingRingComponent;
  let fixture: ComponentFixture<BreathingRingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreathingRingComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BreathingRingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
