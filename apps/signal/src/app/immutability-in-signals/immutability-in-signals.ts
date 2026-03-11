import { Component, signal, ChangeDetectionStrategy, effect } from '@angular/core';

@Component({
  selector: 'app-immutability-in-signals',
  imports: [],
  templateUrl: './immutability-in-signals.html',
  styleUrl: './immutability-in-signals.scss'
})
export class ImmutabilityInSignals {

  // names = signal(['John', 'Jane', 'Joe']);

  // person = signal({ name: 'John Doe', age: 30 });

  // constructor(){
  //   setTimeout(() => {
  //     this.names().push('David'); /// won't udate
  //     this.names.update(names => [...names, 'David']); // this will

  //     this.person.update(person => ({...person, name: 'Jane Doe'}))
  //     console.log('Adding David to the list of names', this.names())
  //   },2000)

  //   effect(() => {
  //     console.log('The perons  ', this.person())
  //   })
  // }

   readonly names = signal(['Alice', 'Bob', 'Charlie']);
  readonly person = signal({ name: 'Alice', age: 30 });

  constructor() {
    setTimeout(() => {
      // 1. Add a new name to the array
      this.names.update(names => [...names, 'David']);

      console.log(this.names())

    }, 1000);

    setTimeout(() => {
      // 2. Change the name of the person while keeping other properties intact

      this.person.update(person => ({ ...person, name: 'Bob' }));

      console.log(this.person())

    }, 2000);

    setTimeout(() => {
      // 3. Convert all the names in the array to uppercase

      this.names.update( name => name.map(n => n.toUpperCase()));

      console.log(this.names())

    }, 3000);

    setTimeout(() => {

      this.names.update( name => name.filter(n => !n.startsWith('B')));

      console.log(this.names())
      // 4. Remove from the array, the name that begins with 'B'

    }, 4000);
  }

}
