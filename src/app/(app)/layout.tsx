"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useOnboarding } from '@/hooks/use-onboarding';
import { MainSidebar } from '@/components/main-sidebar';
import { AppContextProvider } from '@/context/app-context';
import { useUser } from '@/context/user-context';

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isOnboarded } = useOnboarding();
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    // If onboarding status is decided and it's false, or if there's no user, redirect to login
    if ((isOnboarded === false) || (isOnboarded && !user)) {
      router.replace('/login');
    }
  }, [isOnboarded, user, router]);

  // Show a loading spinner while checking auth state
  if (isOnboarded === undefined || !isOnboarded || !user) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return <>{children}</>;
}


export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <AppContextProvider>
        <AuthGuard>
          <div className="flex min-h-screen w-full">
            <MainSidebar />
            <div className="flex flex-col flex-1">
              {children}
            </div>
          </div>
        </AuthGuard>
    </AppContextProvider>
  );
}
