import { Component, inject, resource, signal } from '@angular/core';
import { Api } from './services/api';
import { Numeric } from './numeric/numeric';

@Component({
  selector: 'app-fun-with-resource-api',
  imports: [Numeric],
  templateUrl: './fun-with-resource-api.html',
  styleUrl: './fun-with-resource-api.scss',
})
export class FunWithResourceApi {

    readonly api = inject(Api);

    readonly source = signal(50);

    readonly apiNumber = resource({
      loader: (options) => this.api.getRandomNumberAsync(options.abortSignal),
      defaultValue: -1,
    })

    readonly apiNumberAsync = resource({
      params: () => ({ value: this.source() }),
      loader: (options) => this.api.mutiplyByFiveAsync(options.params.value, (options.abortSignal)),
      defaultValue: -1,
    })


    constructor() {
      this.apiNumber.status();
      this.apiNumberAsync.status();
    }

    reload(){
      this.apiNumber.reload();
      this.apiNumberAsync.reload();
    }

  setLocalValue(val: number) {
    this.apiNumber.set(val);
    this.apiNumberAsync.set(val);
  }

}
