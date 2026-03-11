import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-computed',
  imports: [],
  templateUrl: './computed.html',
  styleUrl: './computed.scss',
})
export class Computed {

  readonly firstNumber = signal(0);

  // 2. replace with a writeable signal with an initial value of 0
  readonly secondNumber = signal(0);

  // 3. replace with a computed signal that emits the sum of the first and second numbers
  readonly sum = computed(() => this.firstNumber() + this.secondNumber());

  setSecondSignalTo10() {
    // 4. set the second number signal to 10
    this.firstNumber.set(10)
  }

  incrementFirstSignal() {
    // 5. increment the first number signal by 1 but only if it's less than 10
    if(this.firstNumber() < 10) {
      this.firstNumber.update( val => val + 1)
    }
  }

  incrementBothSignals() {
    // 6. increment both number signals by 1 with a maximum of 10

    if(this.secondNumber() < 10) {
      this.secondNumber.update(val => val+1)
    }
    this.incrementFirstSignal();

  }


  constructor() {
    // like a subscriber in RxJS that will trigger when signal changes, should be called once
    effect(() => {
      console.log(this.firstNumber());
      console.log(this.secondNumber());
      console.log(this.sum());
    })
  }
}
