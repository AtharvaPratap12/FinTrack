import { Injectable } from '@angular/core';
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  query,
  where
} from 'firebase/firestore';

import { Transaction } from '../models/transaction';
import { db } from '../../firebase.config';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  private collectionName = 'transactions';

  constructor(
    private authService: AuthService
  ) {}

  async getTransactions(): Promise<Transaction[]> {

    const user = await this.authService.getCurrentUser();
    

    if (!user) {
      return [];
    }

    const transactionsRef = collection(
      db,
      this.collectionName
    );

    const transactionsQuery = query(
      transactionsRef,
      where('userId', '==', user.uid)
    );

    const snapshot = await getDocs(transactionsQuery);
    

    return snapshot.docs.map(document => {

      const data = document.data();

      return {
        id: data['id'],
        title: data['title'],
        amount: data['amount'],
        type: data['type'],
        category: data['category'],
        date: data['date']
      } as Transaction;

    });

  }

  async addTransactions(
    transaction: Transaction
  ): Promise<void> {

    const user = await this.authService.getCurrentUser();

    if (!user) {
      throw new Error('User is not authenticated.');
    }

    await addDoc(
      collection(db, this.collectionName),
      {
        ...transaction,
        userId: user.uid
      }
    );

  }

  async deleteTransactions(id: number): Promise<void> {

    const user = await this.authService.getCurrentUser();

    if (!user) {
      throw new Error('User is not authenticated.');
    }

    const transactionsRef = collection(
      db,
      this.collectionName
    );

    const transactionsQuery = query(
      transactionsRef,
      where('userId', '==', user.uid),
      where('id', '==', id)
    );

    const snapshot = await getDocs(transactionsQuery);

    for (const transactionDocument of snapshot.docs) {

      await deleteDoc(
        doc(
          db,
          this.collectionName,
          transactionDocument.id
        )
      );

    }

  }

  async updateTransaction(
    updatedTransaction: Transaction
  ): Promise<void> {

    const user = await this.authService.getCurrentUser();

    if (!user) {
      throw new Error('User is not authenticated.');
    }

    const transactionsRef = collection(
      db,
      this.collectionName
    );

    const transactionsQuery = query(
      transactionsRef,
      where('userId', '==', user.uid),
      where('id', '==', updatedTransaction.id)
    );

    const snapshot = await getDocs(transactionsQuery);

    if (!snapshot.empty) {

      const transactionDocument = snapshot.docs[0];

      await updateDoc(
        doc(
          db,
          this.collectionName,
          transactionDocument.id
        ),
        {
          ...updatedTransaction,
          userId: user.uid
        }
      );

    }

  }

  async getTotalIncome(): Promise<number> {

    const transactions =
      await this.getTransactions();

    return transactions
      .filter(transaction => transaction.type === 'income')
      .reduce(
        (total, transaction) =>
          total + transaction.amount,
        0
      );

  }

  async getTotalExpenses(): Promise<number> {

    const transactions =
      await this.getTransactions();

    return transactions
      .filter(transaction => transaction.type === 'expenses')
      .reduce(
        (total, transaction) =>
          total + transaction.amount,
        0
      );

  }

  async getBalance(): Promise<number> {

    const income =
      await this.getTotalIncome();

    const expenses =
      await this.getTotalExpenses();

    return income - expenses;

  }

}