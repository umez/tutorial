import { Component, inject, input, signal, computed } from '@angular/core';
import { Book } from '../../models/book';
import { Busy } from '../busy/busy';
import { StateService } from '../../services/state.service';

@Component({
  selector: 'app-book-card',
  imports: [Busy],
  templateUrl: './book-card.html',
  styleUrl: './book-card.scss'
})
export class BookCard {

  readonly stock = signal(0);

  readonly stateService = inject(StateService)


}
