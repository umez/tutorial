import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookCard } from './components/book-card/book-card';
import { SearchBox } from './components/search-box/search-box';
import { BooksList } from './components/books-list/books-list';
import { Header } from './components/header/header';

@Component({
  imports: [ CommonModule, BookCard, SearchBox, BooksList, Header],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'book-store-signal';
}
