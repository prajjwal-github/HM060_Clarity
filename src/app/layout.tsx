import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';
import { SmoothScrollProvider } from '@/context/smooth-scroll-provider';
import { AnimatedBackground } from '@/components/animated-background';
import { AppContextProvider } from '@/context/app-context';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });


export const metadata: Metadata = {
  title: 'NeuroFlow',
  description: 'Your Cognitive Operating System',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("font-body antialiased", inter.variable, spaceGrotesk.variable)}>
        <AppContextProvider>
          <SmoothScrollProvider>
            <AnimatedBackground />
            {children}
            <Toaster />
          </SmoothScrollProvider>
        </AppContextProvider>
      </body>
    </html>
  );
}
