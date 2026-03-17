import { FormValueControl, readonly, required } from '@angular/forms/signals';
/* eslint-disable @angular-eslint/component-selector */
import { Component, computed, input, model } from "@angular/core";

@Component({
  selector: 'star-rating',
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.scss',
  host: {
    '[class.disabled]': 'disabled()',
    '[class.readonly]': 'readonly()'
  }
})
export class StartRating  implements FormValueControl<number> {


  readonly value = model<number>(0);

  readonly max = input<number | undefined>(undefined);

  readonly disabled = input<boolean>(false);

  readonly readonly = input<boolean>(false);

  readonly stars = computed(() => Array.from({length: this.max() || 5}, (_, i) => i + 1));


  setValue(value: number) {
    if(this.disabled() || this.readonly())  return;
    this.value.set(value);
  }

}
