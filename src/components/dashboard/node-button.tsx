import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface NodeButtonProps {
  href: string;
  icon: LucideIcon;
  label: string;
  className?: string;
}

export function NodeButton({ href, icon: Icon, label, className }: NodeButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className={cn("relative z-10", className)}
    >
      <Link href={href} className="flex flex-col items-center gap-2 group">
        <div className="relative flex items-center justify-center w-24 h-24 md:w-28 md:h-28 bg-card/50 backdrop-blur-lg rounded-full shadow-lg border-2 border-primary/20 group-hover:border-primary transition-colors duration-300">
           <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse group-hover:animate-none opacity-50 group-hover:opacity-100 transition-opacity"></div>
           <div className="absolute inset-1 bg-background/50 rounded-full"></div>
          <Icon className="relative z-10 w-10 h-10 md:w-12 md:h-12 text-primary transition-transform duration-300 group-hover:scale-110" />
        </div>
        <span className="font-headline text-lg font-semibold text-foreground">{label}</span>
      </Link>
    </motion.div>
  );
}
