import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-circle',
  standalone: true,
  template: `
    <svg class="circle-svg" viewBox="0 0 200 200">
      <!-- Background circle -->
      <circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="rgba(0,0,0,0.05)"
        stroke-width="10"
      />

      <!-- Progress circle -->
      <circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="url(#gradient)"
        stroke-width="10"
        stroke-linecap="round"
        [style.stroke-dasharray]="502.4"
        [style.stroke-dashoffset]="502.4 - (502.4 * progress) / 100"
        transform="rotate(-90 100 100)"
      />

      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: #6dd5ed; stop-opacity: 1" />
          <stop offset="25%" style="stop-color: #c399dc; stop-opacity: 1" />
          <stop offset="50%" style="stop-color: #e879c6; stop-opacity: 1" />
          <stop offset="75%" style="stop-color: #cd79d1; stop-opacity: 1" />
          <stop offset="100%" style="stop-color: #6dd5ed; stop-opacity: 1" />
        </linearGradient>
      </defs>
    </svg>
  `,
  styleUrl: './progress-circle-styles.css',
})
export class ProgressCircle {
  @Input() progress: number = 0;
}
