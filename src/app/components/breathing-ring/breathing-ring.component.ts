import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { BreathingMethod } from '../breathing-methods/breathing-methods.component';
import { BreathingPhase } from '../../constants/breathing-methods.constants';
import {
  ArrowLeftComponent,
  ArrowRightComponent,
  ProgressCircle,
} from '../../svgs';

@Component({
  selector: 'app-breathing-ring',
  standalone: true,
  imports: [
    CommonModule,
    ArrowLeftComponent,
    ArrowRightComponent,
    ProgressCircle,
  ],
  templateUrl: './breathing-ring.component.html',
  styleUrls: ['./breathing-ring.component.css'],
})
export class BreathingRingComponent implements OnChanges {
  @Input() method?: BreathingMethod;

  currentPhaseIndex = 0;
  currentPhase?: BreathingPhase;

  progress = 0;
  isRunning = false;
  private intervalId: any;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['method'] && this.method) {
      this.resetSession();
    }
  }

  onRingClick() {
    if (this.isRunning) {
      this.stopSession();
    } else {
      this.startPhase();
    }
  }

  private startPhase() {
    if (!this.method) return;

    const phases = this.method.phases;
    this.currentPhase = phases[this.currentPhaseIndex];
    this.progress = 0;
    this.isRunning = true;

    const cycleDuration = this.currentPhase.duration * 1000; // ms
    const updateInterval = 5; // ms
    const increment = (100 / cycleDuration) * updateInterval;

    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    this.intervalId = setInterval(() => {
      this.progress += increment;

      if (this.progress >= 100) {
        clearInterval(this.intervalId);
        this.progress = 100;
        this.isRunning = false;

        setTimeout(() => {
          this.progress = 0;
          this.nextPhase();
          this.startPhase();
        }, 300);
      }
    }, updateInterval);
  }

  private nextPhase() {
    if (!this.method) return;

    const phases = this.method.phases;
    this.currentPhaseIndex = (this.currentPhaseIndex + 1) % phases.length;
    this.currentPhase = phases[this.currentPhaseIndex];
  }

  private stopSession() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    this.progress = 0;
    this.isRunning = false;
    this.currentPhaseIndex = 0;
    this.currentPhase = undefined;
  }

  private resetSession() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    this.currentPhaseIndex = 0;
    this.progress = 0;
    this.currentPhase = undefined;
    this.isRunning = false;
  }
}
