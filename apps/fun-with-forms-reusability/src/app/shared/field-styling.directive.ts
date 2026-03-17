import { FieldTree } from '@angular/forms/signals';
/* eslint-disable @angular-eslint/directive-selector */
import { computed, Directive, input } from "@angular/core";

@Directive({
  selector: '[formField]',
  standalone: true,
  host: {
    '[class.invalid]': 'invalid()',
    '[class.valid]': 'valid()',
    '[class.touched]': 'touched()',
    '[class.dirty]': 'dirty()'
  }
})
export class FieldStyleDirective<T> {

  readonly formField = input.required<FieldTree<T>>();
  readonly fieldState = computed(() => this.formField()());
  readonly invalid = computed(() => this.fieldState().invalid());
  readonly valid = computed(() => this.fieldState().valid());
  readonly touched = computed(() => this.fieldState().touched());
  readonly dirty = computed(() => this.fieldState().dirty());

  constructor() {
    console.log('FieldStylingDirective');
  }
}
