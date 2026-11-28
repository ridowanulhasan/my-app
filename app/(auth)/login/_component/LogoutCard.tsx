"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader, LogOut } from "lucide-react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { signOut } from "@/lib/auth-client";

interface LogoutCardProps {
  user: {
    name: string;
    email: string;
  };
}

export default function LogoutCard({ user }: LogoutCardProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(async () => {
      await signOut({
        fetchOptions: {
          onSuccess: () => {
            toast.success("Signed out successfully");
            router.refresh();
          },
          onError: () => {
            toast.error("Failed to sign out");
          },
        },
      });
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Signed in</CardTitle>
        <CardDescription>
          You are currently logged in as{" "}
          <span className="font-medium text-foreground">{user.name}</span> (
          {user.email}).
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Button
          disabled={isPending}
          onClick={handleLogout}
          variant="destructive"
          className="w-full"
        >
          {isPending ? (
            <>
              <Loader className="size-4 animate-spin" />
              <span>Signing out...</span>
            </>
          ) : (
            <>
              <LogOut className="size-4" />
              <span>Sign out</span>
            </>
          )}
        </Button>
        <Link
          href="/"
          className={buttonVariants({ variant: "outline", className: "w-full" })}
        >
          Go to Home
        </Link>
      </CardContent>
    </Card>
  );
}
