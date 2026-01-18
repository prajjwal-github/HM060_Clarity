"use client";

import Link from 'next/link';
import { useUser } from '@/context/user-context';
import { Button } from '@/components/ui/button';
import { FocusRing } from '@/components/dashboard/focus-ring';
import { NodeButton } from '@/components/dashboard/node-button';
import { Smile, CircleDollarSign, Repeat, BookText, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const ParticlesBackground = dynamic(() => import('@/components/particles-background'), { ssr: false });

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0, scale: 0.9 },
  visible: { y: 0, opacity: 1, scale: 1 },
};

export default function DashboardPage() {
  const { user } = useUser();

  return (
    <div className="relative w-full h-full">
      <ParticlesBackground id="dashboard-particles" preset="default" />
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
            Today's You, {user?.name ? user.name.split(' ')[0] : 'Explorer'}
          </h1>
          <p className="text-lg text-muted-foreground mt-2">Here is your cognitive map for today.</p>
        </motion.div>

        <motion.div 
          className="relative w-full max-w-3xl aspect-square flex items-center justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Connection Lines */}
          <div className="absolute w-full h-full">
              <svg width="100%" height="100%" viewBox="0 0 500 500" className="opacity-10 dark:opacity-20">
                  <motion.path d="M 250,250 L 120,120" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.5 }}/>
                  <motion.path d="M 250,250 L 380,120" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.6 }}/>
                  <motion.path d="M 250,250 L 120,380" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.7 }}/>
                  <motion.path d="M 250,250 L 380,380" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.8 }}/>
              </svg>
          </div>

          <Link href="/focus">
            <FocusRing />
          </Link>
          
          <motion.div variants={itemVariants} className="absolute top-[10%] left-1/2 -translate-x-1/2">
              <NodeButton href="/mood" icon={Smile} label="Mood" />
          </motion.div>
          <motion.div variants={itemVariants} className="absolute top-1/2 right-[10%] -translate-y-1/2">
              <NodeButton href="/money" icon={CircleDollarSign} label="Money" />
          </motion.div>
          <motion.div variants={itemVariants} className="absolute bottom-[10%] left-1/2 -translate-x-1/2">
              <NodeButton href="/habits" icon={Repeat} label="Habits" />
          </motion.div>
           <motion.div variants={itemVariants} className="absolute top-1/2 left-[10%] -translate-y-1/2">
              <NodeButton href="/journal" icon={BookText} label="Thoughts" />
          </motion.div>
        </motion.div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <Button asChild size="lg" className="font-bold">
            <Link href="/review">
              Review My Day <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </main>
    </div>
  );
}
