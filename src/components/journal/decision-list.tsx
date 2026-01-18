"use client";

import { useState } from 'react';
import { useJournal } from '@/context/journal-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export function DecisionList() {
  const { decisions } = useJournal();
  const [expandedId, setExpandedId] = useState<string | null>(decisions.length > 0 ? decisions[0].id : null);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Decision History</CardTitle>
        <CardDescription>A log of your past choices and reflections.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96 pr-4">
          <motion.div className="space-y-4" layout>
            <AnimatePresence initial={false}>
              {decisions.map((decision, index) => (
                <motion.div
                  key={decision.id}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                  className="p-4 border rounded-lg bg-card overflow-hidden"
                  onClick={() => setExpandedId(expandedId === decision.id ? null : decision.id)}
                >
                  <motion.div layout="position" className="flex justify-between items-center cursor-pointer">
                    <p className="font-semibold">{decision.decision}</p>
                    <div className="flex items-center gap-4">
                       <span className="text-xs text-muted-foreground">{format(decision.date, 'MMM d, yyyy')}</span>
                       <motion.div
                          animate={{ rotate: expandedId === decision.id ? 180 : 0 }}
                       >
                         <ChevronDown className="h-5 w-5" />
                       </motion.div>
                    </div>
                  </motion.div>
                  
                  <AnimatePresence initial={false}>
                    {expandedId === decision.id && (
                       <motion.div
                        layout
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                          open: { opacity: 1, height: "auto", marginTop: '1rem' },
                          collapsed: { opacity: 0, height: 0, marginTop: '0rem' }
                        }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                      >
                         <p className="text-sm text-muted-foreground">{decision.reason}</p>
                         <div className="mt-2 text-xs">
                             <span>Feeling: <span className="font-medium text-primary">{decision.feeling}</span></span>
                         </div>
                       </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
