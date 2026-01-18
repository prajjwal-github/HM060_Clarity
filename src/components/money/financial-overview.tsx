"use client";

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useMoney } from '@/context/money-context';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { Banknote, CalendarDays, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { CategoryChart } from './category-chart';
import { MetricCard } from './metric-card';

export function FinancialOverview() {
  const { transactions } = useMoney();

  const { income, expenses, balance, expenseByCategory, recentTransactions } = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const balance = income - expenses;

    const expenseByCategory = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        if (!acc[t.category]) {
          acc[t.category] = 0;
        }
        acc[t.category] += t.amount;
        return acc;
      }, {} as Record<string, number>);

    return {
      income,
      expenses,
      balance,
      expenseByCategory: Object.entries(expenseByCategory).map(([name, value]) => ({ name, value })),
      recentTransactions: transactions.slice(0, 10),
    };
  }, [transactions]);

  return (
    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
      <MetricCard 
        title="Balance" 
        value={balance} 
        icon={Wallet} 
        isCurrency 
        className="lg:col-span-2" 
      />
      <MetricCard title="Income" value={income} icon={TrendingUp} isCurrency />
      <MetricCard title="Expenses" value={expenses} icon={TrendingDown} isCurrency />
      
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Banknote /> Expense Breakdown
          </CardTitle>
          <CardDescription>How you spent your money this cycle.</CardDescription>
        </CardHeader>
        <CardContent>
          <CategoryChart data={expenseByCategory} />
        </CardContent>
      </Card>
      
      <Card className="lg:col-span-2">
        <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <CalendarDays /> Recent Transactions
            </CardTitle>
            <CardDescription>Your latest financial movements.</CardDescription>
        </CardHeader>
        <CardContent>
            <ScrollArea className="h-64">
                <div className="space-y-4">
                    {recentTransactions.length > 0 ? recentTransactions.map(t => (
                        <div key={t.id} className="flex justify-between items-center">
                            <div>
                                <p className="font-medium">{t.description}</p>
                                <p className="text-sm text-muted-foreground">{t.category} &bull; {format(t.date, 'MMM d')}</p>
                            </div>
                            <div className={`font-semibold ${t.type === 'income' ? 'text-success' : 'text-destructive'}`}>
                                {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                            </div>
                        </div>
                    )) : (
                      <p className="text-sm text-muted-foreground text-center py-10">No transactions yet.</p>
                    )}
                </div>
            </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
