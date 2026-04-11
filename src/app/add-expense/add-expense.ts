import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../expense.service';
import { ExpenseCategory } from '../models/expense';

@Component({
  selector: 'app-add-expense',
  imports: [FormsModule],
  templateUrl: './add-expense.html',
})
export class AddExpense {

  expenseService = inject(ExpenseService);

  title = '';
  amount = 0;
  category: ExpenseCategory | '' = '';

  categories = this.expenseService.categories;

  addExpense() {

    if (!this.category) {
      alert('Please select a category');
      return;
    }
  
    const newExpense = {
      id: Date.now().toString(),
      title: this.title,
      amount: this.amount,
      category: this.category as ExpenseCategory // 👈 FIX
    };
  
    this.expenseService.addExpense(newExpense);
  

    this.title = '';
    this.amount = 0;
    this.category = '';
  }
}