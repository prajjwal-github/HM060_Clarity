
"use client";

import { AddHabit } from '@/components/habits/add-habit';
import { HabitList } from '@/components/habits/habit-list';
import dynamic from 'next/dynamic';

const ParticlesBackground = dynamic(() => import('@/components/particles-background'), { ssr: false });

export default function HabitsPage() {
  return (
    <div className="relative w-full h-full">
      <ParticlesBackground id="habits-particles" preset="celebrate" />
      <main className="flex-1 flex flex-col p-4 md:p-6 gap-6 relative z-10">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="font-headline text-3xl font-bold">Habit Architect</h1>
            <p className="text-muted-foreground">Build the person you want to be, one habit at a time.</p>
          </div>
          <AddHabit />
        </header>
        
        <HabitList />
      </main>
    </div>
  );
}
