import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule, NgComponentOutlet } from '@angular/common';
import { ConcentrationIcon, SleepIcon, StressIcon } from '../../svgs';
import { BREATHING_METHODS } from '../../constants/breathing-methods.constants';

export interface BreathingMethod {
  id: string;
  name: string;
  icon: any;
  color: string;
}

@Component({
  selector: 'app-breathing-methods',
  standalone: true,
  imports: [
    CommonModule,
    NgComponentOutlet,
    StressIcon,
    ConcentrationIcon,
    SleepIcon,
  ],
  templateUrl: './breathing-methods.component.html',
  styleUrl: './breathing-methods.component.css',
})
export class BreathingMethodsComponent {
  @Output() methodSelected = new EventEmitter<BreathingMethod>();

  breathingMethods = BREATHING_METHODS;

  selectMethod(method: BreathingMethod) {
    this.methodSelected.emit(method);
  }
}
