import { ConcentrationIcon, SleepIcon, StressIcon } from '../svgs';
import { BreathingMethod } from '../components/breathing-methods/breathing-methods.component';

export interface BreathingPhase {
  action: 'inhale' | 'hold' | 'exhale';
  duration: number; // in seconds
}

export const BREATHING_METHODS: BreathingMethod[] = [
  {
    id: 'stress',
    name: 'Stress reduction',
    icon: StressIcon,
    color: '#6DD5ED',
    phases: [
      { action: 'inhale', duration: 5 },
      { action: 'exhale', duration: 5 },
      { action: 'hold', duration: 5 },
    ],
  },
  {
    id: 'concentration',
    name: 'Concentration',
    icon: ConcentrationIcon,
    color: '#E879C6',
    phases: [
      { action: 'inhale', duration: 4 },
      { action: 'hold', duration: 4 },
      { action: 'exhale', duration: 4 },
      { action: 'hold', duration: 4 },
    ],
  },
  {
    id: 'sleep',
    name: 'Sleep and calmness',
    icon: SleepIcon,
    color: '#F093A6',
    phases: [
      { action: 'inhale', duration: 4 },
      { action: 'hold', duration: 7 },
      { action: 'exhale', duration: 8 },
    ],
  },
];
