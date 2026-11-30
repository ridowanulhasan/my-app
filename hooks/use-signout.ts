"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export function useSignOut() {
    const router = useRouter();

    return async function handleSignOut() {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/");
                    toast.success("Signed out successfully");
                },
                onError: () => {
                    toast.error("Failed to sign out");
                },
            },
        });
    };
}