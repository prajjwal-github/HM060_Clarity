"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import { TransactionForm } from '@/components/money/transaction-form';
import { FinancialOverview } from '@/components/money/financial-overview';
import { useMoney } from '@/context/money-context';
import { useMood } from '@/context/mood-context';
import { useToast } from '@/hooks/use-toast';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const ParticlesBackground = dynamic(() => import('@/components/particles-background'), { ssr: false });

export default function MoneyPage() {
  const [openIncome, setOpenIncome] = useState(false);
  const [openExpense, setOpenExpense] = useState(false);
  const [showSpendingAlert, setShowSpendingAlert] = useState(false);
  const { addTransaction } = useMoney();
  const { moods } = useMood();
  const { toast } = useToast();

  useEffect(() => {
    const latestMood = moods.length > 0 ? moods[0] : null;
    if (latestMood && (latestMood.mood === 'sad' || latestMood.mood === 'neutral')) {
      const timer = setTimeout(() => {
        setShowSpendingAlert(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [moods]);
  
  const handleAddTransaction = (data: any) => {
    addTransaction(data);
    toast({
      title: "Transaction added!",
      description: `Your ${data.type} of $${data.amount} has been recorded.`,
    });
  };

  return (
    <div className="relative w-full min-h-full">
      <ParticlesBackground id="money-particles" preset="default" />
      <main className="flex-1 flex flex-col p-4 md:p-6 gap-6 relative z-10">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="font-headline text-3xl font-bold">Financial Hub</h1>
            <p className="text-muted-foreground">Your personal finance command center.</p>
          </div>
        </header>

        <FinancialOverview />
        
        <AlertDialog open={showSpendingAlert} onOpenChange={setShowSpendingAlert}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Emotional Spending Alert</AlertDialogTitle>
              <AlertDialogDescription>
                We noticed you're feeling a bit down today. Be mindful of your spending, as emotions can sometimes influence financial decisions.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogAction onClick={() => setShowSpendingAlert(false)}>Got it</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

         <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2">
            <Dialog open={openExpense} onOpenChange={setOpenExpense}>
              <DialogTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg"
                  >
                    <Plus className="w-8 h-8" />
                  </motion.button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Expense</DialogTitle>
                </DialogHeader>
                <TransactionForm type="expense" onSubmit={handleAddTransaction} onFinished={() => setOpenExpense(false)} />
              </DialogContent>
            </Dialog>
         </div>
      </main>
    </div>
  );
}
