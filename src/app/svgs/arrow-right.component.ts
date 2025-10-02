import { Component } from '@angular/core';

@Component({
  selector: 'app-arrow-right',
  standalone: true,
  template: `
    <svg
      class="arrow-right"
      viewBox="0 0 40 60"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 5 5 Q 30 30 5 55"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
      />
    </svg>
  `,
  styleUrl: './arrow-styles.css',
})
export class ArrowRightComponent {}
