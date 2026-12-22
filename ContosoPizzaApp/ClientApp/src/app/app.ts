import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { PizzaService } from './pizza.service';
import { Pizza, PizzaFormValue, PizzaInput } from './pizza.model';
import { PizzaFormComponent } from './pizza-form.component';
import { PizzaListComponent } from './pizza-list.component';

const SAMPLE_JSON = `[
  { "name": "Margherita", "price": 249, "isGlutenFree": false },
  { "name": "Pepperoni", "price": 349, "isGlutenFree": false },
  { "name": "Cauliflower Crust Veggie", "price": 399, "isGlutenFree": true }
]`;

@Component({
  selector: 'app-root',
  imports: [FormsModule, PizzaFormComponent, PizzaListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly service = inject(PizzaService);

  protected readonly pizzas = signal<Pizza[]>([]);
  protected readonly loading = signal(false);
  protected readonly message = signal('');
  protected readonly error = signal('');
  protected readonly editing = signal<Pizza | null>(null);
  protected readonly bulkText = signal(SAMPLE_JSON);

  ngOnInit(): void {
    this.load();
  }

  // READ: get every pizza from the database through the API
  protected load(): void {
    this.loading.set(true);
    this.service.getAll().subscribe({
      next: (list) => {
        this.pizzas.set(list);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.showError(err);
      },
    });
  }

  // CREATE or UPDATE (the form tells us which by the id)
  protected onSave(value: PizzaFormValue): void {
    this.clearMessages();

    if (value.id === null) {
      const input: PizzaInput = { name: value.name, price: value.price, isGlutenFree: value.isGlutenFree };
      this.service.create(input).subscribe({
        next: (created) => {
          this.message.set(`Added "${created.name}" (id ${created.id}).`);
          this.load();
        },
        error: (err) => this.showError(err),
      });
    } else {
      const pizza: Pizza = { id: value.id, name: value.name, price: value.price, isGlutenFree: value.isGlutenFree };
      this.service.update(pizza).subscribe({
        next: () => {
          this.message.set(`Updated "${pizza.name}".`);
          this.editing.set(null);
          this.load();
        },
        error: (err) => this.showError(err),
      });
    }
  }

  protected startEdit(pizza: Pizza): void {
    this.clearMessages();
    this.editing.set(pizza);
  }

  protected cancelEdit(): void {
    this.editing.set(null);
  }

  // DELETE
  protected onDelete(pizza: Pizza): void {
    if (!window.confirm(`Delete "${pizza.name}"?`)) {
      return;
    }
    this.clearMessages();
    this.service.delete(pizza.id).subscribe({
      next: () => {
        this.message.set(`Deleted "${pizza.name}".`);
        if (this.editing()?.id === pizza.id) {
          this.editing.set(null);
        }
        this.load();
      },
      error: (err) => this.showError(err),
    });
  }

  // Save a whole JSON array into the database in one request
  protected importJson(): void {
    this.clearMessages();

    let data: unknown;
    try {
      data = JSON.parse(this.bulkText());
    } catch {
      this.error.set('That is not valid JSON. Check the commas and quotes.');
      return;
    }

    if (!Array.isArray(data) || data.length === 0) {
      this.error.set('Paste a JSON array with at least one pizza, e.g. [ { "name": "Margherita", "price": 249, "isGlutenFree": false } ]');
      return;
    }

    this.service.createMany(data as PizzaInput[]).subscribe({
      next: (created) => {
        this.message.set(`Saved ${created.length} pizza(s) into the database.`);
        this.load();
      },
      error: (err) => this.showError(err),
    });
  }

  private clearMessages(): void {
    this.message.set('');
    this.error.set('');
  }

  private showError(err: unknown): void {
    this.message.set('');

    if (!(err instanceof HttpErrorResponse)) {
      this.error.set('Something went wrong.');
      return;
    }

    if (err.status === 0) {
      this.error.set('Cannot reach the API. Is the ASP.NET Core app running?');
      return;
    }

    const body = err.error as { errors?: Record<string, string[]>; title?: string } | string | null;
    if (typeof body === 'string' && body) {
      this.error.set(body);
    } else if (body && typeof body === 'object' && body.errors) {
      this.error.set(Object.values(body.errors).flat().join(' '));
    } else {
      this.error.set(`Request failed: ${err.status} ${err.statusText}`);
    }
  }
}
