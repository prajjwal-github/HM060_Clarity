"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import {
  BrainCircuit,
  LayoutDashboard,
  Smile,
  CircleDollarSign,
  Repeat,
  BookText,
  Sparkles,
  CalendarCheck,
  PanelLeft,
  Settings,
  User,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useUser } from "@/context/user-context";
import { useOnboarding } from "@/hooks/use-onboarding";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { AppLogo } from "./app-logo";
import { useTheme } from "@/context/theme-provider";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/mood", icon: Smile, label: "Mood" },
  { href: "/money", icon: CircleDollarSign, label: "Money" },
  { href: "/habits", icon: Repeat, label: "Habits" },
  { href: "/journal", icon: BookText, label: "Journal" },
  { href: "/insights", icon: Sparkles, label: "Insights" },
  { href: "/review", icon: CalendarCheck, label: "Daily Review" },
];

export function MainSidebar() {
  const { user, setUser } = useUser();
  const { clearOnboarding } = useOnboarding();
  const router = useRouter();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  const handleLogout = () => {
    setUser(null);
    clearOnboarding();
    router.push('/login');
  };
  
  const navContent = (
    <>
      <div className="flex-1 overflow-y-auto">
        <nav className="grid items-start px-4 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                pathname.startsWith(item.href) && "bg-muted text-primary"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-4 border-t space-y-2">
        <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-3"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          <span>{theme === 'light' ? 'Dark' : 'Light'} Mode</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center justify-start gap-3 w-full h-auto p-2">
              <Avatar>
                <AvatarImage src={`https://i.pravatar.cc/150?u=${user?.name}`} />
                <AvatarFallback>{user?.name?.charAt(0).toUpperCase() ?? 'U'}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start overflow-hidden">
                <span className="font-medium truncate">{user?.name ?? 'User'}</span>
                <span className="text-xs text-muted-foreground truncate">{user?.mainGoal ? `Goal: ${user.mainGoal.substring(0,20)}...`: ''}</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.name}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  User
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );

  return (
    <>
      <aside className="hidden border-r bg-card/50 md:flex md:flex-col w-64">
        <div className="flex h-16 items-center border-b px-6">
          <AppLogo />
        </div>
        {navContent}
      </aside>
      <header className="flex h-14 items-center gap-4 border-b bg-card/50 backdrop-blur-md px-6 md:hidden sticky top-0 z-40">
        <Sheet>
          <SheetTrigger asChild>
            <Button size="icon" variant="outline">
              <PanelLeft className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex flex-col p-0 bg-card/80 backdrop-blur-xl">
             <div className="flex h-16 items-center border-b px-6">
               <AppLogo />
            </div>
            {navContent}
          </SheetContent>
        </Sheet>
        <div className="flex-1">
          <h1 className="font-headline text-xl font-semibold">
            {navItems.find(item => pathname.startsWith(item.href))?.label}
          </h1>
        </div>
      </header>
    </>
  );
}
