"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader, LogOut } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/auth-client";

export function LogoutButton() {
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
    <Button
      disabled={isPending}
      onClick={handleLogout}
      variant="destructive"
      className="w-fit"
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
  );
}
