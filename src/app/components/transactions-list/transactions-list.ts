import { DecimalPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Transaction } from '../../models/transaction';

@Component({
  selector: 'app-transactions-list',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './transactions-list.html',
  styleUrl: './transactions-list.css'
})
export class TransactionsList {

  @Input() transactions: Transaction[] = [];

  @Output() edit = new EventEmitter<Transaction>();

  @Output() delete = new EventEmitter<number>();


  editTransaction(transaction: Transaction): void {
    this.edit.emit(transaction);
  }

  deleteTransaction(id: number): void {
    this.delete.emit(id);
  }

}   