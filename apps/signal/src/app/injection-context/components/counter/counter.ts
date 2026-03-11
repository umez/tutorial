import { Component, DestroyRef, effect, EffectRef, inject, Injector, OnInit, runInInjectionContext, signal } from '@angular/core';
import { interval } from 'rxjs';
import { startCounting } from '../../util';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter  {


  effRef!: EffectRef;

  private destroyRef = inject(DestroyRef);

  private injector = inject(Injector)


  readonly value = signal(0);

  constructor() {
    // startCounting();

    const int = setInterval(() => {
      this.value.update(v => v + 1);
    }, 1000)

    // effect(() => {
    //   console.log(this.value());
    // })
  }


  stop() {
    this.effRef?.destroy();
  }
  start() {
    this.effRef = effect(() => {
      console.log(this.value())
    }, {
      injector: this.injector
    })
  }

  // ngOnInit(): void {
  // //   runInInjectionContext( this.injector, () => {
  // //     startCounting();
  // //   })
  // }
}
