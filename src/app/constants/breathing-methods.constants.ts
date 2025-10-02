import { ConcentrationIcon, SleepIcon, StressIcon } from '../svgs';
import { BreathingMethod } from '../components/breathing-methods/breathing-methods.component';

export const BREATHING_METHODS: BreathingMethod[] = [
  {
    id: 'stress',
    name: 'Stress reduction',
    icon: StressIcon,
    color: '#6DD5ED',
  },
  {
    id: 'concentration',
    name: 'Concentration',
    icon: ConcentrationIcon,
    color: '#E879C6',
  },
  {
    id: 'sleep',
    name: 'Sleep and calmness',
    icon: SleepIcon,
    color: '#F093A6',
  },
];
