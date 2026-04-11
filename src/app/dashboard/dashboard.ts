import { Component, inject } from '@angular/core';
import { ExpenseService } from '../expense.service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styles: `.card {
      border: 2px solid green;
      border-radius: 15px; 
      padding: 20px;
      margin: 10px;
      text-align: center;
    }`,
})
export class Dashboard {

  expenseService = inject(ExpenseService);

  total = this.expenseService.totalExpense;
  count = this.expenseService.transactionCount;
  highest = this.expenseService.highestExpense;
  average = this.expenseService.averageExpense;


}
