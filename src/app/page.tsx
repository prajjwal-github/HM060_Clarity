'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/app-logo';
import { ArrowRight, BrainCircuit, BookOpen, Repeat } from 'lucide-react';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: BrainCircuit,
    title: 'Cognitive Mapping',
    description: 'Visualize your day and see how your mood, habits, and spending are interconnected.',
    image: PlaceHolderImages.find(img => img.id === 'feature-1'),
  },
  {
    icon: BookOpen,
    title: 'AI-Powered Journal',
    description: 'Log your decisions and let our AI find hidden patterns and offer actionable insights.',
    image: PlaceHolderImages.find(img => img.id === 'feature-2'),
  },
  {
    icon: Repeat,
    title: 'Habit Architect',
    description: 'Build the person you want to be, one consistent habit at a time.',
    image: PlaceHolderImages.find(img => img.id === 'feature-3'),
  },
];

const FADE_DOWN_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: -10 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' } },
};

export default function HomePage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-1');

  return (
    <div className="flex flex-col min-h-screen">
       <motion.header 
          initial="hidden"
          animate="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="fixed top-0 left-0 w-full p-4 sm:p-6 z-50 flex justify-between items-center backdrop-blur-md"
        >
          <motion.div variants={FADE_DOWN_ANIMATION_VARIANTS}>
            <AppLogo />
          </motion.div>
          <motion.div variants={FADE_DOWN_ANIMATION_VARIANTS}>
            <Button asChild variant="ghost">
              <Link href="/login">Sign In</Link>
            </Button>
          </motion.div>
      </motion.header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center text-center min-h-screen px-4 pt-24 pb-12 overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10"
          >
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-foreground bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 py-2">
              Your Cognitive <br/> Operating System
            </h1>
            <p className="mt-6 mb-10 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground text-balance">
              NeuroFlow helps you understand your mind, build better habits, and make smarter decisions with the power of AI.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild size="lg" className="font-bold text-lg group">
                <Link href="/login">
                  Start Your Journey <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 sm:py-32 px-4 relative">
          <div className="max-w-6xl mx-auto">
            <div className="text-center">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="font-headline text-4xl font-bold">A More Intentional Life is Waiting</motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Everything you need to gain clarity and focus.
              </motion.p>
            </div>
            <div className="mt-16 grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
                  className="bg-card/50 backdrop-blur-sm border rounded-xl p-6 text-center"
                >
                  {feature.image && (
                    <div className="relative h-48 w-full mb-6 rounded-lg overflow-hidden border">
                       <Image
                        src={feature.image.imageUrl}
                        alt={feature.image.description}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={feature.image.imageHint}
                        sizes="(max-width: 768px) 100vw, 33vw"
                       />
                    </div>
                  )}
                  <h3 className="text-2xl font-bold font-headline">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <footer className="w-full p-6 text-center text-sm text-muted-foreground relative">
        <p>&copy; {new Date().getFullYear()} NeuroFlow. All rights reserved.</p>
      </footer>
    </div>
  );
}
