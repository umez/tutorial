import { Injectable } from "@angular/core";
import { delay, map, Observable, of } from "rxjs";

@Injectable()
export class ApiService {


  getPrimeFactors(n: number): Observable<number[]> {
    return of(n).pipe(
      delay(1000),
      map(getPrimeFactors)
    );
  }

}

function getPrimeFactors(n: number): number [] {
  const factors: number[] = [];
  for (let i = 2; i <= n; i++) {
    while (n % i === 0) {
      factors.push(i);
      n /= i;
    }
  }
  return factors;
}
