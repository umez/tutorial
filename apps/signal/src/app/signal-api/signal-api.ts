import { vi } from 'vitest';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Component, effect, ElementRef, signal, viewChild, viewChildren } from '@angular/core';
import { RATES } from './components/rates';
import { CurrencyConverter } from './components/currency-converter/currency-converter';
import { OptionSelector } from './components/option-selector/option-selector.component';
import { OptionDirective } from './components/option-selector/option-directive';
import { RgbDirective } from './directives/rgb.directive';

@Component({
  selector: 'app-signal-api',
  imports: [ReactiveFormsModule, CurrencyConverter, OptionSelector, OptionDirective, RgbDirective],
  templateUrl: './signal-api.html',
  styleUrl: './signal-api.scss',
})
export class SignalApi {

  currencyConverter = viewChild.required(CurrencyConverter)
  currencyConverters = viewChildren(CurrencyConverter)

  divRef = viewChild.required('divRef', {read: ElementRef})

  readonly currencies = Object.keys(RATES);
  readonly currency = signal('GBP');
  amount = new FormControl(100);
  // currency = new FormControl('USD');

  constructor() {
    effect(() => {
      // this will run after onInit and afterViewInit
      console.log(this.currencyConverter())
    })
  }

  onRefresh() {
    // console.log(this.currencyConverter)
    // console.log('fafasffsff')
  }

  stopall() {
    for (const cc of this.currencyConverters()) {
      // cc.stopRefresh()
    }
  }






}
