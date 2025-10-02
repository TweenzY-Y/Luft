import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { BreathingMethod } from '../breathing-methods/breathing-methods.component';
import {
  ArrowLeftComponent,
  ArrowRightComponent,
  ProgressCircle,
} from '../../svgs';

interface BreathingPhase {
  action: 'inhale' | 'hold' | 'exhale';
  duration: number; // in seconds
}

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

  // Breathing modes
  modes: Record<string, BreathingPhase[]> = {
    relax: [
      { action: 'inhale', duration: 5 },
      { action: 'exhale', duration: 5 },
    ],
    concentration: [
      { action: 'inhale', duration: 4 },
      { action: 'hold', duration: 4 },
      { action: 'exhale', duration: 4 },
      { action: 'hold', duration: 4 },
    ],
    sleep: [
      { action: 'inhale', duration: 4 },
      { action: 'hold', duration: 7 },
      { action: 'exhale', duration: 8 },
    ],
  };

  currentMode: keyof typeof this.modes = 'relax';
  currentPhaseIndex = 0;
  currentPhase?: BreathingPhase;

  progress = 0;
  isRunning = false;
  private intervalId: any;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['method'] && this.method) {
      this.setMode(
        this.method.id === 'stress'
          ? 'relax'
          : this.method.id === 'concentration'
          ? 'concentration'
          : 'sleep'
      );
    }
  }

  onRingClick() {
    if (this.isRunning) {
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }

      this.progress = 0;
      this.isRunning = false;
      this.currentPhaseIndex = 0;
      this.currentPhase = undefined;
    } else {
      this.startPhase();
    }
  }

  startPhase() {
    const phases = this.modes[this.currentMode];
    this.currentPhase = phases[this.currentPhaseIndex];
    this.progress = 0;
    this.isRunning = true;

    const cycleDuration = this.currentPhase.duration * 1000;
    const updateInterval = 5;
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

  nextPhase() {
    const phases = this.modes[this.currentMode];
    this.currentPhaseIndex = (this.currentPhaseIndex + 1) % phases.length;
    this.currentPhase = phases[this.currentPhaseIndex];
  }

  setMode(mode: keyof typeof this.modes) {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    this.currentMode = mode;
    this.currentPhaseIndex = 0;
    this.progress = 0;
    this.currentPhase = undefined;
    this.isRunning = false;
  }
}
