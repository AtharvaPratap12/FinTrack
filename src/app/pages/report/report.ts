import { DecimalPipe } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { TransactionService } from '../../services/transaction';
import { Transaction } from '../../models/transaction';

@Component({
  imports: [DecimalPipe],
  selector: 'app-report',
  styleUrl: './report.css',
  templateUrl: './report.html',
})
export class Report implements OnInit {

  transactions: Transaction[] = [];

  totalIncome = 0;
  totalExpenses = 0;
  balance = 0;
  averageExpenses = 0;

  expensesCategories: {
    category: string;
    amount: number;
  }[] = [];

  constructor(
    private transactionService: TransactionService,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit(): Promise<void> {

    await this.loadReportData();

  }

  async loadReportData(): Promise<void> {

    this.transactions =
      await this.transactionService.getTransactions();

    this.totalIncome =
      await this.transactionService.getTotalIncome();

    this.totalExpenses =
      await this.transactionService.getTotalExpenses();

    const expenseTransactions = this.transactions.filter(
      transaction => transaction.type === 'expenses'
    );

    this.averageExpenses = expenseTransactions.length
      ? this.totalExpenses / expenseTransactions.length
      : 0;

    this.balance =
      await this.transactionService.getBalance();

    this.calculateCategoryExpenses();

    this.cdr.markForCheck();

  }

  calculateCategoryExpenses(): void {

    const categoryTotals: { [key: string]: number } = {};

    this.transactions
      .filter(transaction => transaction.type === 'expenses')
      .forEach(transaction => {

        if (!categoryTotals[transaction.category]) {
          categoryTotals[transaction.category] = 0;
        }

        categoryTotals[transaction.category] += transaction.amount;

      });

    this.expensesCategories = Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category,
        amount
      }));

  }

}