"use client";

import { useState } from 'react';
import { useJournal } from '@/context/journal-context';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageSquareQuote, Heart, Brain } from 'lucide-react';
import { Card } from '../ui/card';

export function DecisionList() {
  const { decisions } = useJournal();
  const [expandedId, setExpandedId] = useState<string | null>(decisions.length > 0 ? decisions[0].id : null);

  if (decisions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-96 bg-card/50">
        <Brain className="w-16 h-16 text-muted-foreground/50 mb-4" />
        <h3 className="font-headline text-xl font-semibold">Your Journal is Empty</h3>
        <p className="text-muted-foreground mt-2">Log your first decision to start building a map of your mind.</p>
      </div>
    )
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm">
      <ScrollArea className="h-96 w-full">
        <motion.div className="space-y-4 p-4" layout>
          <AnimatePresence initial={false}>
            {decisions.map((decision) => (
              <motion.div
                key={decision.id}
                layout
                initial={{ opacity: 0, height: 0, y: 20 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                className="bg-background/50 border rounded-lg overflow-hidden shadow-sm"
              >
                <motion.div 
                  layout="position" 
                  className="flex justify-between items-center cursor-pointer p-4"
                  onClick={() => setExpandedId(expandedId === decision.id ? null : decision.id)}
                >
                  <div className="flex items-center gap-4">
                    <MessageSquareQuote className="w-5 h-5 text-primary" />
                    <p className="font-semibold text-foreground">{decision.decision}</p>
                  </div>
                  <div className="flex items-center gap-4">
                     <span className="text-xs text-muted-foreground">{format(decision.date, 'MMM d, yyyy')}</span>
                     <motion.div
                        animate={{ rotate: expandedId === decision.id ? 180 : 0 }}
                     >
                       <ChevronDown className="h-5 w-5 text-muted-foreground" />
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
                        open: { opacity: 1, height: "auto", marginTop: '0rem' },
                        collapsed: { opacity: 0, height: 0, marginTop: '0rem' }
                      }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="px-4 pb-4"
                    >
                      <div className="border-t pt-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">{decision.reason}</p>
                        <div className="mt-4 flex items-center gap-2 text-xs">
                           <Heart className="w-4 h-4 text-pink-500" />
                           <span className="text-muted-foreground">Feeling: <span className="font-medium text-foreground">{decision.feeling}</span></span>
                        </div>
                      </div>
                     </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </ScrollArea>
    </Card>
  );
}
