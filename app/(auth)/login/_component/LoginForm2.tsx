'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader, Mail } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { authClient, signIn } from "@/lib/auth-client";
import { toast } from "sonner";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginForm() {
    const router = useRouter();
    const [githubPending, githubTransition] = useTransition();
    const [emailPending, startEmailTransition] = useTransition();
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);

    const LoginWithGhub = async () => {
        githubTransition(async () => {
            await signIn.social({
                provider: 'github',
                callbackURL: "/", // Where to redirect after login
                fetchOptions: {
                    onSuccess: () => {
                        toast.success('Signed With Github account , you will be redirected...')
                    },
                    onError: () => {
                        toast.error('Failed to sign in with Github account')
                    }
                }
            });
        });
    };

    const handleSendOtp = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) {
            toast.error("Please enter your email address");
            return;
        }

        startEmailTransition(async () => {
            await authClient.emailOtp.sendVerificationOtp({
                email: email.trim(),
                type: "sign-in",
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("Verification code sent to your email");
                        setOtpSent(true);
                    },
                    onError: (ctx) => {
                        toast.error(ctx.error.message || "Failed to send verification code");
                    },
                },
            });
        });
    };

    const handleVerifyOtp = (e: React.FormEvent) => {
        e.preventDefault();
        if (otp.length !== 6) {
            toast.error("Please enter the 6-digit verification code");
            return;
        }

        startEmailTransition(async () => {
            await signIn.emailOtp({
                email: email.trim(),
                otp,
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("Signed in successfully");
                        router.push("/");
                        router.refresh();
                    },
                    onError: (ctx: { error?: { message?: string } }) => {
                        toast.error(ctx.error?.message || "Invalid or expired code");
                    },
                },
            });
        });
    };

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="text-xl">
                        Welcome back !
                    </CardTitle>
                    <CardDescription>
                        Login with your Github or email account
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button disabled={githubPending || emailPending} onClick={LoginWithGhub} className="w-full" variant="outline">
                        {githubPending ? <>
                            <Loader className="size-4 animate-spin" />
                            <span>Loading...</span> </> :
                            <>
                                <Image src="/github-svgrepo-com.svg" alt="GitHub" width={16} height={16} />
                                Sign In here with Github
                            </>
                        }
                    </Button>
                    <div className="my-4 flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="h-px flex-1 bg-border" />
                        <span>
                            Or continue with
                        </span>
                        <span className="h-px flex-1 bg-border" />
                    </div>
                    {!otpSent ? (
                        <form onSubmit={handleSendOtp} className="flex flex-col gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="email">
                                    Email
                                </Label>
                                <Input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="yourmail@gmail.com"
                                    required
                                    disabled={emailPending}
                                />
                            </div>

                            <Button type="submit" disabled={emailPending || githubPending}>
                                {emailPending ? (
                                    <>
                                        <Loader className="size-4 animate-spin" />
                                        <span>Sending code...</span>
                                    </>
                                ) : (
                                    <>
                                        <Mail className="size-4" />
                                        <span>Continue with email</span>
                                    </>
                                )}
                            </Button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="otp">
                                    Verification code sent to {email}
                                </Label>
                                <InputOTP
                                    id="otp"
                                    maxLength={6}
                                    value={otp}
                                    onChange={setOtp}
                                    disabled={emailPending}
                                >
                                    <InputOTPGroup>
                                        <InputOTPSlot index={0} />
                                        <InputOTPSlot index={1} />
                                        <InputOTPSlot index={2} />
                                        <InputOTPSlot index={3} />
                                        <InputOTPSlot index={4} />
                                        <InputOTPSlot index={5} />
                                    </InputOTPGroup>
                                </InputOTP>
                            </div>

                            <Button type="submit" disabled={emailPending || otp.length !== 6}>
                                {emailPending ? (
                                    <>
                                        <Loader className="size-4 animate-spin" />
                                        <span>Verifying...</span>
                                    </>
                                ) : (
                                    <span>Verify & Sign In</span>
                                )}
                            </Button>

                            <Button
                                type="button"
                                variant="ghost"
                                disabled={emailPending}
                                onClick={() => {
                                    setOtpSent(false);
                                    setOtp("");
                                }}
                            >
                                Use a different email
                            </Button>
                        </form>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}