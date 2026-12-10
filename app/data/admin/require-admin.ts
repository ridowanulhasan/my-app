import "server-only";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

export async function requireAdmin() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        return redirect("/login");
    }

    if (session.user.role !== "admin") {
        return redirect("/not-admin");
    }

    return session;
}


export async function requireAdminApi() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        return {
            session: null,
            errorResponse: NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            ),
        } as const;
    }

    if (session.user.role !== "admin") {
        return {
            session: null,
            errorResponse: NextResponse.json(
                { error: "Forbidden" },
                { status: 403 }
            ),
        } as const;
    }

    return { session, errorResponse: null } as const;
}