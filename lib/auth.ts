import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db"; // your prisma client instance
import { emailOTP } from "better-auth/plugins";
import { resend } from "./resend";
import { admin } from "better-auth/plugins"

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "sqlite", ...etc
    }),
    socialProviders: {
        github: {
            clientId: process.env.AUTH_GITHUB_CLIENT_ID as string,
            clientSecret: process.env.AUTH_GITHUB_SECRET as string,
        },
    },
    account: {
        accountLinking: {
            enabled: true,
        },
    },

    plugins: [emailOTP({
        async sendVerificationOTP({ email, otp, }) {
            await resend.emails.send({
                from: 'LMS-project <onboarding@resend.dev>',
                to: [email],
                subject: "Verify your email for LMS-Project",
                html: `<p>Your otp is <strong> ${otp} </strong> </p>`
            });

        }
    }),

    admin()

    ],



});