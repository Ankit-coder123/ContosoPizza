import { Component, computed, effect, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Pizza, PizzaFormValue } from './pizza.model';

@Component({
  selector: 'app-pizza-form',
  imports: [FormsModule],
  template: `
    <form (ngSubmit)="submit()" class="form">
      <label>
        Pizza name
        <input name="name" [(ngModel)]="name" maxlength="100" placeholder="e.g. Hawaiian" />
      </label>

      <label class="price">
        Price (₹)
        <input type="number" name="price" [(ngModel)]="price" min="0.01" step="0.01" placeholder="e.g. 299" />
      </label>

      <label class="check">
        <input type="checkbox" name="glutenFree" [(ngModel)]="isGlutenFree" />
        Gluten free
      </label>

      <div class="actions">
        <button type="submit" class="btn primary" [disabled]="!valid()">
          {{ pizza() ? 'Update pizza' : 'Add pizza' }}
        </button>
        @if (pizza()) {
          <button type="button" class="btn" (click)="cancelled.emit()">Cancel</button>
        }
      </div>
    </form>
  `,
})
export class PizzaFormComponent {
  // Input: the pizza being edited (null means "add new")
  readonly pizza = input<Pizza | null>(null);

  // Outputs: events sent up to the parent page
  readonly saved = output<PizzaFormValue>();
  readonly cancelled = output<void>();

  protected readonly name = signal('');
  protected readonly price = signal<number | null>(null);
  protected readonly isGlutenFree = signal(false);

  // The button is enabled only when there is a name and a price above zero
  protected readonly valid = computed(
    () => this.name().trim().length > 0 && (this.price() ?? 0) > 0,
  );

  constructor() {
    // Fill the form whenever a different pizza is chosen for editing
    effect(() => {
      const p = this.pizza();
      this.name.set(p?.name ?? '');
      this.price.set(p?.price ?? null);
      this.isGlutenFree.set(p?.isGlutenFree ?? false);
    });
  }

  protected submit(): void {
    if (!this.valid()) {
      return;
    }

    this.saved.emit({
      id: this.pizza()?.id ?? null,
      name: this.name().trim(),
      price: this.price() ?? 0,
      isGlutenFree: this.isGlutenFree(),
    });

    if (!this.pizza()) {
      this.name.set('');
      this.price.set(null);
      this.isGlutenFree.set(false);
    }
  }
}
