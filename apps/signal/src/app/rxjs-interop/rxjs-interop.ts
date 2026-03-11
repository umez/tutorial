
import { Component, inject, OnInit, signal } from '@angular/core';
import { ApiService } from './api.service';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { interval, switchMap } from 'rxjs';

@Component({
  selector: 'app-rxjs-interop',
  imports: [],
  templateUrl: './rxjs-interop.html',
  styleUrl: './rxjs-interop.scss',
  providers: [ApiService]
})
export class RxjsInterop implements OnInit {

  // number = signal(10);

  // number$ = toObservable(this.number);

  // api = inject(ApiService);



  // results$ = this.number$.pipe(
  //   switchMap(n => this.api.getPrimeFactors(n))
  // );

  // primeFactors = toSignal(this.results$, {initialValue: []});

  // increase() {
  //   this.number.update(n => n + 1);
  // }


  // decrease() {
  //   this.number.update(n => Math.max(n - 1, 3));
  // }

  // constructor() {
  //   this.number$.subscribe(res => console.log(res))
  // }

 // 1. Create an observable called number$ that emits an integer value every second

  number$ = interval(1000);

  // 2. Convert the observable to a signal called number from the number$ observable.

  number = toSignal(this.number$, {initialValue: 0});

  // 3. Add an element in the UI that displays the value of the 'number' signal.


  readonly myName = signal('John Doe');
  // 4. Create an observable called myName$ from the "myName" signal

  myName$ = toObservable(this.myName);

  // 5. Subscribe to myName$ and log the value to the console so that you log every name change from the UI.

  constructor() {
    // this.myName$.subscribe(res => console.log(res))
  }


  ngOnInit() {
    // 6. challenge - repeat steps 1 - 4 in this method
    // this.myName$.subscribe(res => console.log(res))
  }


}
