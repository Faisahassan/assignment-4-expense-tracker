import { Injectable, signal, computed } from '@angular/core';
import { Expense, ExpenseCategory } from './models/expense';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  

  expenses = signal<Expense[]>([]);

  categories = signal<ExpenseCategory[]>([
    'Work',
    'Personal',
    'Grocery',
    'Utilities',
    'Shopping',
    'Travel',
    'Food'
  ]);

totalExpense = computed(() =>
  this.expenses().reduce((sum, exp) => sum + exp.amount, 0)
);

transactionCount = computed(() =>
  this.expenses().length
);

highestExpense = computed(() =>
  Math.max(...this.expenses().map(exp => exp.amount), 0)
);

averageExpense = computed(() =>
  this.expenses().length === 0
    ? 0
    : this.totalExpense() / this.transactionCount()
);

addExpense(expense: Expense) {
  this.expenses.update(current => [...current, expense]);
}

deleteExpense(id: string) {
  this.expenses.update(current =>
    current.filter(exp => exp.id !== id)
  );
}

}
