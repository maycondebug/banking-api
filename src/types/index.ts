
type AccountType = 'checking' | 'savings';
type Currency = 'USD' | 'BRL' | 'EUR';
type TransactionType = 'deposit' | 'withdrawal' | 'transfer';

export interface User {
    id: string;
    name: string;
    cpf: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}

export interface Account {
    id: string;
    userId: string;
    value: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    currency: Currency;
    type: AccountType;

}

export interface Transaction {
    id: string;
    sourceAccountId: string;
    targetAccountId: string | null;
    value: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    type: TransactionType;
    currency: Currency;
}

export interface ApiResponse<T> {
    data: T;
    success: boolean;
    message?: string;
}