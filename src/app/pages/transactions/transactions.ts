import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { TransactionService } from '../../services/transaction';
import { Transaction } from '../../models/transaction';
import { TransactionsList } from '../../components/transactions-list/transactions-list';
import { NotificationService } from '../../services/notifications';

@Component({
  selector: 'app-transactions',
  imports: [ReactiveFormsModule, FormsModule, TransactionsList],
  templateUrl: './transactions.html',
  styleUrl: './transactions.css'
})
export class Transactions implements OnInit {

  transactions: Transaction[] = [];
  editingTransactionId: number | null = null;
  filteredTransactions: Transaction[] = [];

  searchText = '';
  selectedCategory = 'All';
  selectedType = 'All';

  showTransactionForm = false;

  transactionForm;

  constructor(
    private transactionService: TransactionService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private notificationService: NotificationService,
    private cdr: ChangeDetectorRef
  ) {

    this.transactionForm = this.fb.group({
      title: ['', Validators.required],
      amount: [0, [Validators.required, Validators.min(1)]],
      type: ['expenses', Validators.required],
      category: ['Food', Validators.required],
      date: ['', Validators.required]
    });

  }

  toggleTransactionForm(): void {

    this.showTransactionForm = !this.showTransactionForm;

    if (!this.showTransactionForm) {
      this.cancelEdit();
    }

  }

  async ngOnInit(): Promise<void> {

    await this.loadTransactions();

    this.route.queryParams.subscribe(params => {

      if (params['add'] === 'true') {
        this.showTransactionForm = true;
      }

    });

  }

  async loadTransactions(): Promise<void> {

    this.transactions =
      await this.transactionService.getTransactions();

    this.filteredTransactions = [...this.transactions];

    this.cdr.markForCheck();

  }

  applyFilters(): void {

    const search = this.searchText.trim().toLowerCase();

    this.filteredTransactions = this.transactions.filter(transaction => {

      const matchesSearch =
        transaction.title.toLowerCase().includes(search);

      const matchesCategory =
        this.selectedCategory === 'All' ||
        transaction.category === this.selectedCategory;

      const matchesType =
        this.selectedType === 'All' ||
        transaction.type === this.selectedType.toLowerCase();

      return matchesSearch && matchesCategory && matchesType;

    });

  }

  async addTransactions(): Promise<void> {

    if (this.transactionForm.invalid) {

      this.transactionForm.markAllAsTouched();

      return;

    }

    const formValue = this.transactionForm.value;

    if (this.editingTransactionId !== null) {

      const updatedTransaction: Transaction = {

        id: this.editingTransactionId,

        title: formValue.title!.trim(),

        amount: Number(formValue.amount),

        type: formValue.type as 'income' | 'expenses',

        category: formValue.category!,

        date: formValue.date!

      };

      await this.transactionService.updateTransaction(
        updatedTransaction
      );

    } else {

      const newTransaction: Transaction = {

        id: Date.now(),

        title: formValue.title!.trim(),

        amount: Number(formValue.amount),

        type: formValue.type as 'income' | 'expenses',

        category: formValue.category!,

        date: formValue.date!

      };

      await this.transactionService.addTransactions(
        newTransaction
      );

      this.notificationService.addNotification(

        newTransaction.type === 'income'
          ? 'Income added'
          : 'Expense added',

        `${newTransaction.title} · ₹${newTransaction.amount.toLocaleString('en-IN')}`,

        newTransaction.type === 'income'
          ? 'income'
          : 'expense'

      );

    }

    await this.loadTransactions();

    this.cancelEdit();

  }

  cancelEdit(): void {

    this.editingTransactionId = null;

    this.showTransactionForm = false;

    this.transactionForm.reset({

      title: '',

      amount: 0,

      type: 'expenses',

      category: 'Food',

      date: ''

    });

  }

  editTransaction(transaction: Transaction): void {

    this.showTransactionForm = true;

    this.editingTransactionId = transaction.id;

    this.transactionForm.patchValue({

      title: transaction.title,

      amount: transaction.amount,

      type: transaction.type,

      category: transaction.category,

      date: transaction.date

    });

  }

  async deleteTransaction(id: number): Promise<void> {

    const confirmed = confirm(
      "Are you sure you wannt to delete this transaction?"
    );

    if (!confirmed) {
      return;
    }

    const transaction = this.transactions.find(
      transaction => transaction.id === id
    );

    if (transaction) {

      this.notificationService.addNotification(

        'Transaction deleted',

        `${transaction.title} · ₹${transaction.amount.toLocaleString('en-IN')}`,

        'delete'

      );

    }

    await this.transactionService.deleteTransactions(id);

    await this.loadTransactions();

  }

}