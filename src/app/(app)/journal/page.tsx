
"use client";

import { DecisionForm } from '@/components/journal/decision-form';
import { DecisionList } from '@/components/journal/decision-list';
import dynamic from 'next/dynamic';

const ParticlesBackground = dynamic(() => import('@/components/particles-background'), { ssr: false });

export default function JournalPage() {
  return (
    <div className="relative w-full h-full">
      <ParticlesBackground id="journal-particles" preset="calm" />
      <main className="flex-1 flex flex-col p-4 md:p-6 gap-6 relative z-10">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="font-headline text-3xl font-bold">Decision Journal</h1>
            <p className="text-muted-foreground">Understand your choices, improve your life.</p>
          </div>
          <DecisionForm />
        </header>

        <DecisionList />
      </main>
    </div>
  );
}
