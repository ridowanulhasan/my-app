import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";


export default function Login() {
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
                    <Button className="w-full" variant="outline">
                        <LogIn className="size-4" />
                        Sign In here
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
                            <Input type='email' id='email' placeholder="yourmail@gmail.com" />

                        </div>

                        <Button>

                            Continue with email
                        </Button>
                    </div>

                </CardContent>

            </Card>
        </div>
    );
}