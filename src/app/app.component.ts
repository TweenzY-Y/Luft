import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { BreathingRingComponent } from './components/breathing-ring/breathing-ring.component';
import { BreathingMethodsComponent } from './components/breathing-methods/breathing-methods.component';
import { BREATHING_METHODS } from './constants/breathing-methods.constants';
import { BreathingMethod } from './components/breathing-methods/breathing-methods.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    BreathingRingComponent,
    BreathingMethodsComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  selectedMethod: BreathingMethod = BREATHING_METHODS[0];

  onMethodSelected(method: BreathingMethod) {
    this.selectedMethod = method;
  }
}
