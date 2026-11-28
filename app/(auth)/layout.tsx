import { buttonVariants } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"


export default function AuthLayout({ children }: { children: React.ReactNode }) {

    return (
        <div className="relaive flex flex-col min-h-svh items-center justify-center">
            <Link href='/' className={buttonVariants({ variant: "outline", className: "absolute top-4 left-4" })}>
                <ArrowLeft className="size-4" />
                Back
            </Link>
            <div className="w-full max-w-md flex flex-col p-8 gap-4">
                <Link href='/' className="flex items-center gap-2 font-medium justify-center">
                    <Image src="/quora.png" width={32} height={32} alt="logo" />
                    Marshall LMS

                </Link>
                {children}

                < div className="text-center text-sm text-muted-foreground">
                    By clicking coninue you agree to our <span className="font-medium hover:underline">Terms and Service </span>
                    and  <span className="font-medium hover:underline">privacy policy</span>
                </div>
            </div>
        </div >
    )
}