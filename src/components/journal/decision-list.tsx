"use client";

import { useJournal } from '@/context/journal-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export function DecisionList() {
  const { decisions } = useJournal();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Decision History</CardTitle>
        <CardDescription>A log of your past choices and reflections.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96 pr-4">
          <div className="space-y-4">
            <AnimatePresence>
              {decisions.map((decision, index) => (
                <motion.div
                  key={decision.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="p-4 border rounded-lg bg-card"
                >
                  <p className="font-semibold">{decision.decision}</p>
                  <p className="text-sm text-muted-foreground mt-1">{decision.reason}</p>
                  <div className="flex justify-between items-center mt-2 text-xs">
                      <span>Feeling: <span className="font-medium">{decision.feeling}</span></span>
                      <span>{format(decision.date, 'MMM d, yyyy')}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
