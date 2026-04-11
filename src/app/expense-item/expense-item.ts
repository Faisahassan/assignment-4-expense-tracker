import { Component, input, inject } from '@angular/core';
import { Expense } from '../models/expense';
import { ExpenseService } from '../expense.service';

@Component({
  selector: 'app-expense-item',
  templateUrl: './expense-item.html',
})
export class ExpenseItem {

  expense = input.required<Expense>();

  expenseService = inject(ExpenseService);

  delete() {
    this.expenseService.deleteExpense(this.expense().id);
  }
}