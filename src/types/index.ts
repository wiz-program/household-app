export type TransactionType = 'income' | 'expense';
export type IncomeCategory = '給与' | '副収入' | 'お小遣い' | 'その他';
export type ExpenseCategory = '食費' | '日用品' | '光熱費' | '家賃' | '交際費' | '娯楽費' | '医療費' | '教育費' | '美容費' | '交通費' | 'その他';

export interface Transaction {
  id: string,
  date: string,
  amount: number,
  content: string,
  type: TransactionType,
  category: IncomeCategory | ExpenseCategory
}

export interface Balance {
  income: number,
  expense: number,
  balance: number
}

export interface CalendarContent {
  start: string,
  income: string,
  expense: string,
  balance: string
}