'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import { FcGoogle } from 'react-icons/fc';

import { AppLogo } from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useUser } from '@/context/user-context';
import dynamic from 'next/dynamic';

const VantaBackground = dynamic(() => import('@/components/vanta-background'), {
  ssr: false,
  loading: () => <div className="fixed top-0 left-0 w-full h-full -z-10 bg-background" />
});


const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

const signupSchema = z.object({
  name: z.string().min(2, 'Name is required.'),
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;
type SignupFormValues = z.infer<typeof signupSchema>;

export default function LoginPage() {
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const { setUser } = useUser();

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const signupForm = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: '', email: '', password: ''},
  });
  
  const handleAuthAction = (data: LoginFormValues | SignupFormValues) => {
    setIsLoading(true);

    let userName = '';
    if ('name' in data) { // Signup
      userName = data.name;
    } else { // Login
      const nameFromEmail = data.email.split('@')[0];
      userName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
    }
    
    // Set user in context before redirecting
    setUser({ name: userName });
    
    toast({
        title: isSigningUp ? 'Account Created!' : 'Logged In!',
        description: "You're being redirected...",
    });

    // This simulates a successful auth action and redirects
    setTimeout(() => {
        router.push(isSigningUp ? '/onboarding' : '/dashboard');
        setIsLoading(false);
    }, 1500);
  };
  
  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-background overflow-hidden relative">
      <VantaBackground />
      <div className="absolute top-8 left-8 z-10">
        <Link href="/">
           <AppLogo />
        </Link>
      </div>

      <div className="w-full max-w-md z-10">
        <motion.div
            layout
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "circOut" }}
            className="rounded-xl border bg-card/50 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
        >
          <motion.div layout="position" className="mb-6 text-center">
            <h1 className="font-headline text-3xl font-bold">
              {isSigningUp ? 'Create an Account' : 'Welcome Back'}
            </h1>
            <p className="text-muted-foreground">
              {isSigningUp ? 'to start your journey with NeuroFlow.' : 'to continue your journey.'}
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.form
              key={isSigningUp ? 'signup' : 'login'}
              variants={formVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.3 }}
              onSubmit={isSigningUp ? signupForm.handleSubmit(handleAuthAction) : loginForm.handleSubmit(handleAuthAction)}
              className="space-y-4"
            >
              {isSigningUp && (
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Alex Doe" {...signupForm.register('name')} />
                  <p className="text-sm font-medium text-destructive h-4">{signupForm.formState.errors.name?.message}</p>
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" {...(isSigningUp ? signupForm.register('email') : loginForm.register('email'))} />
                 <p className="text-sm font-medium text-destructive h-4">{signupForm.formState.errors.email?.message || loginForm.formState.errors.email?.message}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" {...(isSigningUp ? signupForm.register('password') : loginForm.register('password'))} />
                 <p className="text-sm font-medium text-destructive h-4">{signupForm.formState.errors.password?.message || loginForm.formState.errors.password?.message}</p>
              </div>

              <Button type="submit" className="w-full font-bold" disabled={isLoading}>
                {isLoading ? 'Processing...' : (isSigningUp ? 'Create Account' : 'Sign In')}
              </Button>
            </motion.form>
          </AnimatePresence>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <Button variant="outline" className="w-full">
            <FcGoogle className="mr-2 h-5 w-5" />
            Google
          </Button>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isSigningUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={() => setIsSigningUp(!isSigningUp)}
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              {isSigningUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
