import { CommonModule } from '@angular/common';
import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-fun-with-effect',
  imports: [CommonModule],
  templateUrl: './fun-with-effect.html',
  styleUrl: './fun-with-effect.scss',
})
export class FunWithEffect {
  readonly x = signal(10);

  readonly isLarge = signal(false);

  constructor() {
    effect(async () => {
      if(this.x() > 12) {
        console.log('x is greter than 12')
        // after promise it works as expected
        await new Promise(resolve => {
          setTimeout(() => {
            resolve(true)
          }, 1000)
        })
        this.isLarge.set(true);
      }
    }
    // , {
    //   allowSignalWrites: true
    // }
  )
  }

  increment() {
    this.x.update(val => val + 1)
  }
}
