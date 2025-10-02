import { Component } from '@angular/core';

@Component({
  selector: 'app-stress-icon',
  standalone: true,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="method-icon"
    >
      <path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />

      <path
        d="M9 12L10.5 10L12 14L13.5 10L15 12"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.6"
      />

      <circle cx="6" cy="8" r="1" fill="currentColor" opacity="0.5" />
      <circle cx="18" cy="8" r="1" fill="currentColor" opacity="0.5" />
      <circle cx="12" cy="18" r="1" fill="currentColor" opacity="0.4" />
    </svg>
  `,
  styleUrl: './method-icon-styles.css',
})
export class StressIcon {}
