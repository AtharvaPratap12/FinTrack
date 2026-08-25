import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { TransactionService } from '../../services/transaction';
import { Transaction } from '../../models/transaction';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DecimalPipe, BaseChartDirective, RouterLink],
  selector: 'app-dashboards',
  styleUrl: './dashboards.css',
  templateUrl: './dashboards.html',
})
export class Dashboards implements OnInit {

  transactions: Transaction[] = [];

  totalIncome = 0;
  totalExpense = 0;
  balance = 0;

  public chartType: 'doughnut' = 'doughnut';

  public chartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Income', 'Expenses'],
    datasets: [
      {
        data: [0, 0]
      }
    ]
  };

  public chartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

  public categoryChartType: 'bar' = 'bar';

  public categoryChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [
      {
        label: 'Expenses',
        data: []
      }
    ]
  };

  public categoryChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    }
  };

  constructor(
    private transactionService: TransactionService,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit(): Promise<void> {

    this.transactions =
      await this.transactionService.getTransactions();

    await this.calculateTotals();

  }

  async calculateTotals(): Promise<void> {

    this.totalIncome =
      await this.transactionService.getTotalIncome();

    this.totalExpense =
      await this.transactionService.getTotalExpenses();

    this.balance =
      await this.transactionService.getBalance();

    this.chartData = {
      labels: ['Income', 'Expenses'],
      datasets: [
        {
          data: [
            this.totalIncome,
            this.totalExpense
          ]
        }
      ]
    };

    const categoryTotals: { [key: string]: number } = {};

    this.transactions
      .filter(transaction => transaction.type === 'expenses')
      .forEach(transaction => {

        if (!categoryTotals[transaction.category]) {
          categoryTotals[transaction.category] = 0;
        }

        categoryTotals[transaction.category] += transaction.amount;

      });

    this.categoryChartData = {
      labels: Object.keys(categoryTotals),
      datasets: [
        {
          label: 'Expenses',
          data: Object.values(categoryTotals)
        }
      ]
    };

    this.cdr.markForCheck();

  }

}