import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreathingMethodsComponent } from './breathing-methods.component';

describe('BreathingMethodsComponent', () => {
  let component: BreathingMethodsComponent;
  let fixture: ComponentFixture<BreathingMethodsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreathingMethodsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BreathingMethodsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
