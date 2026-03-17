import { Component, computed, contentChild, effect, input } from "@angular/core";
import { FormField } from "@angular/forms/signals";

@Component({
  selector: 'app-field',
  imports: [],
  templateUrl: './field-wrapper.html',
  styleUrl: './field-wrapper.scss'
})
export class FieldWrapper<T> {
  readonly label = input('');
  readonly fieldDirective = contentChild.required(FormField<T>);
  readonly formFieldState = computed(() => this.fieldDirective().state());
  readonly errors = computed(() => this.formFieldState().errors());
  readonly required = computed(() => this.formFieldState().required())

  constructor(){
    effect(() => {
      console.log(this.fieldDirective())
    })
  }
}
