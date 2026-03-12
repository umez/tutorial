import { rxResource } from '@angular/core/rxjs-interop';
import { HttpClient, httpResource } from "@angular/common/http";
import {  inject, Injectable, linkedSignal, resource, ResourceStreamItem, signal } from "@angular/core";
import { Book } from "../models/book";
import { map, of } from 'rxjs';
import { webSocketObservable } from '../tools/web-socket-observable';

@Injectable({
  providedIn: 'root'
})
export class StateService {

  readonly apiBase = 'http://localhost:3000/api/books';

  readonly wsBase = 'ws://localhost:3000/ws';

  #keyword = signal<string>('the');

  http = inject(HttpClient);

  setKeyword(value: string) {
    this.#keyword.set(value);
  }

  get keyword() {
    return this.#keyword.asReadonly();
  }

  #searchList = httpResource<Book[]>(() => ({ // httpResource is use only to get info not for put post etc
    url: `${this.apiBase}/search`,
    params: {
      q: this.#keyword()
    },
     defaultValue: [],
  }))

  #selectedBookId = linkedSignal<Book[], string>({
    source: () => this.fetchBooklist.value() || [],
    computation: (books, prev) => {
      // for first time load
      if(!prev) {
        return books.length > 0 ? books[0].id : '';
      }

      // if there is no prev value
      if(prev.value === '' && books.length > 0) {
        return books[0].id;
      }
      console.log(prev.value)
      return prev.value;
    },
  });

  #selectedBook = rxResource({
    params: () => ({id: this.#selectedBookId()}),
    stream: (options) => options.params.id
    ? this.http.get<Book>(`${this.apiBase}/${options.params.id}`)
    : of(null),
    defaultValue: null
  })

  // #selectedStock = resource({
  //   params: () => ({id: this.#selectedBookId()}),
  //   stream: async (options) => {
  //     const res = signal<ResourceStreamItem<number>>({value: 0});
  //     if(options.params.id) {
  //       const ws = new WebSocket(`${this.wsBase}/stock/${options.params.id}`);
  //       ws.onmessage = (e) => {
  //         const data = JSON.parse(e?.data);
  //         if(data?.stock) {
  //           res.set({value : data.stock});
  //         }
  //       }
  //       options.abortSignal.addEventListener('abort', () => {
  //         ws.close();
  //       })
  //     }
  //     return res;
  //   }
  // })

  #selectedStock = rxResource({
    params: () => ({id: this.#selectedBookId()}),
    stream: (options) => {
      if(!options.params.id) {
        return of(0);
      } else {
        return webSocketObservable<{stock: number }>(`${this.wsBase}/stock/${options.params.id}`).pipe(
          map(data => data.stock)
        );
      }
    }
  })

  get selectedStock() {
    return this.#selectedStock.asReadonly();
  }

  get selectedBook() {
    return this.#selectedBook.asReadonly();
  }

  get fetchBooklist() {
    return this.#searchList.asReadonly();
  }

  get selectedBookId() {
    return this.#selectedBookId.asReadonly();
  }


  setSelectedBookId(value: string) {
    console.log(value)
    this.#selectedBookId.set(value);
  }



}
