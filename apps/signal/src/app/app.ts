
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, effect, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BehaviorSubject, combineLatest, firstValueFrom, map } from 'rxjs';
import { mySignal } from './my-signal';
import { CommonModule } from '@angular/common';


// type Options = Record<string, string>;

@Component({
  imports: [RouterModule, CommonModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  // changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  protected title = 'signal';

  counter = 0;

  // private cdRef = inject(ChangeDetectorRef)
  // constructor() {
  //   // setInterval(() => {
  //   //  this.counter++;
  //   //  console.log(this.counter)
  //   //  this.cdRef.markForCheck();
  //   // }, 1000);

  //   this.selectedValue$.subscribe(val => console.log(val))

  // }

  // // doNothing() {}

  // readonly options$ = new BehaviorSubject<Options>({r: 'red', g: 'green', b: 'blue'});

  // readonly selectedKey$= new BehaviorSubject<string>('b');

  // readonly selectedValue$ = combineLatest([this.options$, this.selectedKey$]).pipe(
  //   map(([options, selectedKey]) => options[selectedKey])
  // );

  // switchOptions() {
  //   this.options$.next({
  //     m: 'magenta',
  //     y: 'yellow',
  //     c: 'cyan',
  //   });
  //   this.selectedKey$.next('c');  }


  // readonly a$ = new BehaviorSubject(1);
  // readonly b$ = new BehaviorSubject(2);

  // readonly sum$ = combineLatest([this.a$, this.b$]).pipe(
  //   map(([a, b]) => a + b)
  // );

  // async incA() {
  //   const sum = await firstValueFrom(this.sum$);
  //   if(sum < 10) {
  //     this.a$.next(this.a$.value + 1);
  //   }
  // }

  // readonly firstSignal = signal(42);
  // readonly secondSignal = signal('What is Signals?');

   readonly firstSignal = signal(42);
  readonly secondSignal = signal('What is Signals?');

  readonly derivedSignal = computed(() => this.firstSignal() * 10)

  setSignals() {
    this.firstSignal.set(42000000);
    this.secondSignal.set('Signals are the future of reactive programming');
    this.firstSignal.update( value => value + 1);
  }

  updateSignals() {
    this.firstSignal.update( value => value + 1);
    this.secondSignal.update( value =>  value + '!');
  }

  constructor() {
    effect(() => {
    //   console.log(this.firstSignal());
    //   console.log(this.secondSignal());
    //   console.log(this.derivedSignal());
    })
  }


}
