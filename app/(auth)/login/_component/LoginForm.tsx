'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader, Loader2, LogIn, Send } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { authClient, signIn } from "@/lib/auth-client";
import { toast } from "sonner";
import { useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";


export default function LoginForm() {
    const router = useRouter();
    const [githubPending, githubTransition] = useTransition()
    const [emailPending, startEmailTransition] = useTransition();
    const [email, setEmail] = useState('')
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
        })

    };
    const signInWithEmail = () => {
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
                        router.push(`/verify-request?email=${encodeURIComponent(email.trim())}`);
                    },
                    onError: (ctx) => {
                        toast.error(ctx.error.message || "Failed to send verification code");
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
                        Login with your Github email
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
                    <div className="flex flex-col gap-4">
                        < div className="grid gap-2">
                            <Label htmlFor="email">
                                Email
                            </Label>
                            <Input
                                type='email'
                                id='email'
                                placeholder="yourmail@gmail.com"
                                required
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                            />

                        </div>

                        <Button
                            disabled={emailPending}
                            onClick={signInWithEmail}
                        >

                            {emailPending ?
                                <><Loader2 className="size-4 animate-spin" />
                                    <span>Loading...</span> </> :
                                <>
                                    <Send className="size-4" />
                                    Continue with email</>}
                        </Button>
                    </div>

                </CardContent>

            </Card>
        </div>
    )

}