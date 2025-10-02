import { Component } from '@angular/core';

@Component({
  selector: 'app-concentration-icon',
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
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="2"
        fill="none"
      />

      <circle
        cx="12"
        cy="12"
        r="6"
        stroke="currentColor"
        stroke-width="2"
        fill="none"
        opacity="0.7"
      />

      <circle cx="12" cy="12" r="2.5" fill="currentColor" opacity="0.8" />

      <path
        d="M12 2L12 6"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        opacity="0.6"
      />

      <path
        d="M12 18L12 22"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        opacity="0.6"
      />

      <path
        d="M2 12L6 12"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        opacity="0.6"
      />

      <path
        d="M18 12L22 12"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        opacity="0.6"
      />
    </svg>
  `,
  styleUrl: './method-icon-styles.css',
})
export class ConcentrationIcon {}
