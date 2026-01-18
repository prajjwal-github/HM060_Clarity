"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useOnboarding } from '@/hooks/use-onboarding';
import { MainSidebar } from '@/components/main-sidebar';
import { useUser } from '@/context/user-context';

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isOnboarded } = useOnboarding();
  const { user } = useUser();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Wait until the onboarding status is loaded from storage
    if (isOnboarded === undefined) {
      return;
    }

    if (!user) {
      // If there's no user, they must log in.
      router.replace('/login');
    } else if (!isOnboarded) {
      // If there is a user but they haven't onboarded, send them to onboarding.
      router.replace('/onboarding');
    } else {
      // If the user is logged in and onboarded, they can see the content.
      setIsChecking(false);
    }
  }, [isOnboarded, user, router]);

  // While checking, show a loading spinner.
  if (isChecking) {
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
    <AuthGuard>
      <div className="flex min-h-screen w-full">
        <MainSidebar />
        <div className="flex flex-col flex-1">
          {children}
        </div>
      </div>
    </AuthGuard>
  );
}
