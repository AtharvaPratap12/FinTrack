export interface Transaction {
    id: number;
    title: string;
    amount: number;
    type: 'income' | 'expenses';
    category: string;
    date: string;
}

