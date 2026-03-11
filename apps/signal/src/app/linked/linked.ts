import { Component, linkedSignal, signal } from '@angular/core';
import { PRODUCTS } from './product';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-linked',
  imports: [JsonPipe],
  templateUrl: './linked.html',
  styleUrl: './linked.scss',
})
export class Linked {

  readonly products = signal(['Apple', 'Banana', 'Cherry']);

  // readonly selectedProduct = signal('Apple');
  // readonly selectedProduct = linkedSignal(() => this.products()[0])

  readonly selectedProduct = linkedSignal<string[], string>({
    source: this.products,
    computation: (prod, prev) => {
      if (!prev) return prod[0];
      if (prod.includes(prev.value)) return prev.value;
      return prod[0];
    }
  })

  addProduct() {
    this.products.update(prods => [...prods, PRODUCTS[prods.length]]);
  }

  removeProduct(sss: 'first' | 'last') {
    if (sss === 'first') {
      this.products.update(prods => prods.slice(1, prods.length));
    } else {
      this.products.update(prods => prods.slice(0, -1));
    }
  }

  nextProduct() {
    this.selectedProduct.update(selected => {
      const index = this.products().indexOf(selected);
      // console.log((index + 1) )
      // console.log(this.products().length)
      // console.log((index + 1) % this.products().length)
      return this.products()[(index + 1) % this.products().length];
    });
  }

  prevProduct() {
    this.selectedProduct.update(selected => {
      const index = this.products().indexOf(selected);
      // console.log((index - 1 + this.products().length) % this.products().length)
      return this.products()[(index - 1 + this.products().length) % this.products().length];
    });
  }

}
