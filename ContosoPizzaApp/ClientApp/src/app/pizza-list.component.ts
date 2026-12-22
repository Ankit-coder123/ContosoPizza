import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Pizza } from './pizza.model';

@Component({
  selector: 'app-pizza-list',
  imports: [CurrencyPipe],
  template: `
    @if (loading()) {
      <p class="muted">Loading pizzas...</p>
    } @else if (pizzas().length === 0) {
      <p class="muted">No pizzas yet. Add one above.</p>
    } @else {
      <table class="table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th class="num">Price</th>
            <th>Gluten free</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          @for (p of pizzas(); track p.id) {
            <tr>
              <td>{{ p.id }}</td>
              <td>{{ p.name }}</td>
              <td class="num">{{ p.price | currency: 'INR' : 'symbol' : '1.2-2' }}</td>
              <td>
                @if (p.isGlutenFree) {
                  <span class="badge yes">Gluten free</span>
                } @else {
                  <span class="badge no">Contains gluten</span>
                }
              </td>
              <td class="right">
                <button class="btn small" (click)="editPizza.emit(p)">Edit</button>
                <button class="btn small danger" (click)="deletePizza.emit(p)">Delete</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    }
  `,
})
export class PizzaListComponent {
  readonly pizzas = input.required<Pizza[]>();
  readonly loading = input(false);

  readonly editPizza = output<Pizza>();
  readonly deletePizza = output<Pizza>();
}
