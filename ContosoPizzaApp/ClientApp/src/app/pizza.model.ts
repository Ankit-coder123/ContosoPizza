export interface Pizza {
  id: number;
  name: string;
  price: number;
  isGlutenFree: boolean;
}

// A pizza that has not been saved yet (the database creates the id)
export type PizzaInput = Omit<Pizza, 'id'>;

// What the form sends back to the page: id is null when adding a new pizza
export interface PizzaFormValue {
  id: number | null;
  name: string;
  price: number;
  isGlutenFree: boolean;
}
