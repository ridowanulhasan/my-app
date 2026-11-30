import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { GraduationCap, LogIn } from "lucide-react";

import { auth } from "@/lib/auth";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/themeToggle";
import { LogoutButton } from "@/components/auth/LogoutButton";

async function NavbarAuth() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    return (
      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-muted-foreground sm:inline-block">
          Hi, <span className="font-medium text-foreground">{session.user.name}</span>
        </span>
        <LogoutButton />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/login"
        className={buttonVariants({ variant: "ghost", size: "sm" })}
      >
        <LogIn className="size-4" />
        Sign in
      </Link>
      <Link
        href="/login"
        className={buttonVariants({ size: "sm" })}
      >
        Get Started
      </Link>
    </div>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="size-5" />
          </div>
          <span className="text-lg">LearnFlow</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          <a href="#courses" className="transition-colors hover:text-foreground">
            Courses
          </a>
          <a href="#features" className="transition-colors hover:text-foreground">
            Features
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-foreground">
            How it Works
          </a>
          <a href="#testimonials" className="transition-colors hover:text-foreground">
            Reviews
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Suspense
            fallback={
              <div className="h-8 w-24 animate-pulse rounded-md bg-muted" />
            }
          >
            <NavbarAuth />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
