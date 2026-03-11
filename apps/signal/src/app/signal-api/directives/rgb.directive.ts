import { computed, Directive, ElementRef, input, signal } from "@angular/core";

@Directive({
  // eslint-disable-next-line @angular-eslint/directive-selector
  selector: '[rgb]',
  host: {
    '[style.color]': 'color()', // instead of houstBinding
    '(click)': 'invert()' // instead of eventBinding
  }
})
export class RgbDirective {


  constructor(private el: ElementRef) {
    console.log(el)
  }
  red = input(0)
  green = input(0)
  blue = input(0)

  inteverted = signal(false)

  color = computed(() =>
    this.inteverted() ? `rgb(${255 - this.red()}, ${255 - this.green()}, ${255 - this.blue()})` :
    `rgb(${this.red()}, ${this.green()}, ${this.blue()})`
  )

  invert() {
    this.inteverted.update(v => !v)
  }



}
