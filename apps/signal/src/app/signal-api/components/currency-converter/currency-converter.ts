import { Component, computed, EventEmitter, input,  output,  Output } from '@angular/core';
import { RATES } from '../rates';
import { BehaviorSubject, interval, map, startWith, switchMap } from 'rxjs';
import { outputFromObservable, takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-currency-converter',
  imports: [],
  templateUrl: './currency-converter.html',
  styleUrl: './currency-converter.scss',
})
export class CurrencyConverter {

  readonly manualRefresh$ = new BehaviorSubject(undefined);

  readonly reFreshRequires = this.manualRefresh$.pipe(
    switchMap(() => interval(5000).pipe(startWith(0))),
    takeUntilDestroyed()
  )

  readonly refreshRequired = outputFromObservable(this.reFreshRequires);

  readonly currency = input.required<string>();
  readonly amount = input.required<number>();
  readonly rate = computed(() => RATES[this.currency()]);
  readonly converted = computed(() => this.rate() *  this.amount());

  // stopRefresh() {}
  // onRefresh() {
  //   this.convertedAmount.emit()
  // }

}
