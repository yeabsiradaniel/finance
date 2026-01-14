import React, { createContext, useState, useContext, ReactNode } from "react";

export interface Transaction {
  id: string;
  category: string;
  description: string;
  amount: number; // positive for income, negative for expense
  date: string;
}

export interface Budget {
  id: string;
  category: string;
  spent: number;
  total: number;
}

interface DataContextType {
  transactions: Transaction[];
  budgets: Budget[];
  addTransaction: (transaction: Omit<Transaction, "id" | "date">) => void;
  updateBudget: (budgetId: string, newTotal: number) => void;
}

const initialTransactions: Transaction[] = [
  {
    id: "1",
    category: "Food",
    description: "Groceries",
    amount: -50.25,
    date: "2026-01-14",
  },
  {
    id: "2",
    category: "Salary",
    description: "Monthly Salary",
    amount: 3000,
    date: "2026-01-13",
  },
  {
    id: "3",
    category: "Transport",
    description: "Gas",
    amount: -30.0,
    date: "2026-01-13",
  },
  {
    id: "4",
    category: "Entertainment",
    description: "Cinema",
    amount: -15.5,
    date: "2026-01-12",
  },
  {
    id: "5",
    category: "Food",
    description: "Restaurant",
    amount: -45.8,
    date: "2026-01-11",
  },
  {
    id: "6",
    category: "Shopping",
    description: "Clothes",
    amount: -120.0,
    date: "2026-01-10",
  },
  {
    id: "7",
    category: "Freelance",
    description: "Project X",
    amount: 500,
    date: "2026-01-09",
  },
  {
    id: "8",
    category: "Bills",
    description: "Electricity",
    amount: -75.0,
    date: "2026-01-08",
  },
];

const initialBudgets: Budget[] = [
  { id: "1", category: "Groceries", spent: 450, total: 600 },
  { id: "2", category: "Entertainment", spent: 150, total: 200 },
  { id: "3", category: "Transport", spent: 100, total: 150 },
  { id: "4", category: "Shopping", spent: 350, total: 300 },
  { id: "5", category: "Utilities", spent: 50, total: 100 },
];

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);

  const addTransaction = (transaction: Omit<Transaction, "id" | "date">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Math.random().toString(),
      date: new Date().toISOString().split("T")[0],
    };
    setTransactions((prev) => [newTransaction, ...prev]);
    setBudgets((prev) =>
      prev.map((b) =>
        b.category === newTransaction.category
          ? { ...b, spent: b.spent + Math.abs(newTransaction.amount) }
          : b,
      ),
    );
  };

  const updateBudget = (budgetId: string, newTotal: number) => {
    setBudgets((prev) =>
      prev.map((b) => (b.id === budgetId ? { ...b, total: newTotal } : b)),
    );
  };

  return (
    <DataContext.Provider
      value={{ transactions, budgets, addTransaction, updateBudget }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};
