import { Suspense } from "react";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { ThemeToggle } from "@/components/ui/themeToggle";
import { buttonVariants } from "@/components/ui/button";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

async function UserSessionStatus() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session ? (
    <div className="flex flex-col gap-3">
      <p>Hi {session.user.name} , You are logged in.</p>
      <LogoutButton />
    </div>
  ) : (
    <div className="flex flex-col gap-3">
      <p>You are not logged in</p>
      <Link href="/login" className={buttonVariants({ className: "w-fit" })}>
        <LogIn className="size-4" />
        Sign in
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col gap-4 p-16">
      <h1 className="text-3xl font-bold underline">heollo</h1>
      <ThemeToggle />
      <Suspense fallback={<p>Checking session...</p>}>
        <UserSessionStatus />
      </Suspense>
    </div>
  );
}
