import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pizza, PizzaInput } from './pizza.model';

// Talks to the ASP.NET Core Web API (same address the page was loaded from)
@Injectable({ providedIn: 'root' })
export class PizzaService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/pizza';

  getAll(): Observable<Pizza[]> {
    return this.http.get<Pizza[]>(this.baseUrl);
  }

  create(pizza: PizzaInput): Observable<Pizza> {
    return this.http.post<Pizza>(this.baseUrl, pizza);
  }

  createMany(pizzas: PizzaInput[]): Observable<Pizza[]> {
    return this.http.post<Pizza[]>(`${this.baseUrl}/bulk`, pizzas);
  }

  update(pizza: Pizza): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${pizza.id}`, pizza);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
