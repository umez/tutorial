import { Component } from '@angular/core';
import { Counter } from './components/counter/counter';

@Component({
  selector: 'app-injection-context',
  imports: [Counter],
  templateUrl: './injection-context.html',
  styleUrl: './injection-context.scss',
})
export class InjectionContext {

  showCounter = false;

  toggleCounter() {
    this.showCounter = !this.showCounter;
  }
}
