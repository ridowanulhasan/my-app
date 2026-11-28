import { Suspense } from "react";
import { auth } from "@/lib/auth";
import LoginForm from "./_component/LoginForm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

async function LoginContent() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (session) return redirect("/");

    return <LoginForm />;
}

export default function LoginPage() {
    return (
        <Suspense fallback={null}>
            <LoginContent />
        </Suspense>
    );
}