"use client";

import { useEffect, useRef } from "react";
import { useInView, animate, motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  isCurrency?: boolean;
  className?: string;
}

function useCountUp(to: number, duration: number = 1.5) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView && ref.current) {
      const from = parseFloat(ref.current.textContent || "0");
      const controls = animate(from, to, {
        duration,
        onUpdate(value) {
          if (ref.current) {
            ref.current.textContent = value.toFixed(2);
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView, to, duration]);

  return ref;
}

export function MetricCard({ title, value, icon: Icon, isCurrency = false, className }: MetricCardProps) {
  const countUpRef = useCountUp(value);

  const valueColor = title === 'Balance'
    ? (value >= 0 ? 'text-foreground' : 'text-destructive')
    : title === 'Income' ? 'text-success' : 'text-destructive';

  return (
    <motion.div whileHover={{ y: -5, transition: { duration: 0.2 } }}>
      <Card className={cn("bg-card/50 backdrop-blur-sm", className)}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className={`text-4xl font-bold ${valueColor}`}>
            {isCurrency && "$"}
            <span ref={countUpRef}>0.00</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
