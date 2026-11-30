'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { authClient, signIn } from "@/lib/auth-client";
import { Loader } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

export default function VerifyRequestForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get("email")?.trim() ?? "";

    const [otp, setOtp] = useState("");
    const [verifyPending, startVerifyTransition] = useTransition();
    const [resendPending, startResendTransition] = useTransition();

    const isPending = verifyPending || resendPending;

    const handleVerifyOtp = (e: React.FormEvent) => {
        e.preventDefault();

        if (!email) {
            toast.error("Email address is missing. Please sign in again.");
            router.push("/login");
            return;
        }

        if (otp.length !== 6) {
            toast.error("Please enter the 6-digit verification code");
            return;
        }

        startVerifyTransition(async () => {
            await signIn.emailOtp({
                email,
                otp,
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("Email verified! Redirecting...");
                        router.push("/");
                        router.refresh();
                    },
                    onError: (ctx: { error?: { message?: string } }) => {
                        toast.error(ctx.error?.message || "Invalid or expired verification code");
                    },
                },
            });
        });
    };

    const handleResendOtp = () => {
        if (!email) {
            toast.error("Email address is missing. Please sign in again.");
            router.push("/login");
            return;
        }

        startResendTransition(async () => {
            await authClient.emailOtp.sendVerificationOtp({
                email,
                type: "sign-in",
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("A new verification code has been sent");
                        setOtp("");
                    },
                    onError: (ctx) => {
                        toast.error(ctx.error?.message || "Failed to resend verification code");
                    },
                },
            });
        });
    };

    return (
        <Card className="mx-auto w-full">
            <CardHeader className="text-center">
                <CardTitle className="text-xl font-bold">
                    Please verify your email
                </CardTitle>
                <CardDescription>
                    {email
                        ? `Enter the 6-digit code sent to ${email}`
                        : "You didn't provide a email for verification. Please try again."}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
                    <div className="flex flex-col items-center gap-2">
                        <InputOTP
                            maxLength={6}
                            value={otp}
                            onChange={setOtp}
                            disabled={isPending}
                            containerClassName="gap-2"
                        >
                            <InputOTPGroup>
                                <InputOTPSlot index={0} />
                                <InputOTPSlot index={1} />
                                <InputOTPSlot index={2} />
                            </InputOTPGroup>
                            <InputOTPGroup>
                                <InputOTPSlot index={3} />
                                <InputOTPSlot index={4} />
                                <InputOTPSlot index={5} />
                            </InputOTPGroup>
                        </InputOTP>
                    </div>

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={isPending || otp.length !== 6}
                    >
                        {verifyPending ? (
                            <>
                                <Loader className="size-4 animate-spin" />
                                <span>Verifying...</span>
                            </>
                        ) : (
                            "Verify Account"
                        )}
                    </Button>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <button
                            type="button"
                            onClick={handleResendOtp}
                            disabled={isPending || !email}
                            className="underline-offset-4 hover:text-foreground hover:underline disabled:pointer-events-none disabled:opacity-50"
                        >
                            {resendPending ? "Resending..." : "Resend code"}
                        </button>
                        <Link
                            href="/login"
                            className="underline-offset-4 hover:text-foreground hover:underline"
                        >
                            Back to login
                        </Link>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
