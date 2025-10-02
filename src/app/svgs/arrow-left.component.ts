import { Component } from '@angular/core';

@Component({
  selector: 'app-arrow-left',
  standalone: true,
  template: `
    <svg
      class="arrow-left"
      viewBox="0 0 40 60"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 35 5 Q 10 30 35 55"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
      />
    </svg>
  `,
  styleUrl: './arrow-styles.css',
})
export class ArrowLeftComponent {}
