"use client";

import {
    BookOpen,
    ChevronDownIcon,
    Home,
    LayoutDashboardIcon,
    LogOutIcon,
} from "lucide-react";
import { useSignOut } from "@/hooks/use-signout";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";


interface iAppProps {
    name: string;
    email: string;
    image: string;
}

export function UserDropdown({ email, name, image }: iAppProps) {
    const handleSignOut = useSignOut();



    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger render={<Button variant="ghost" className="h-auto p-0 hover:bg-transparent" />}>

                <Avatar>
                    <AvatarImage src={image} alt="Profile image" />
                    <AvatarFallback>
                        {name ? name[0].toUpperCase() : email[0].toUpperCase()}
                    </AvatarFallback>
                </Avatar>
                <ChevronDownIcon
                    size={16}
                    className="opacity-60"
                    aria-hidden="true"
                />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                    <DropdownMenuLabel className="flex min-w-0 flex-col">
                        <span className="text-foreground truncate text-sm font-medium">
                            {name}
                        </span>
                        <span className="text-muted-foreground truncate text-xs font-normal">
                            {email}
                        </span>
                    </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem render={<Link href="/" />}>
                        <Home size={16} className="opacity-60" aria-hidden="true" />
                        <span>Home</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem render={<Link href="/courses" />}>
                        <BookOpen size={16} className="opacity-60" aria-hidden="true" />
                        <span>Courses</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem render={<Link href="/dashboard" />}>
                        <LayoutDashboardIcon
                            size={16}
                            className="opacity-60"
                            aria-hidden="true"
                        />
                        <span>Dashboard</span>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                    <LogOutIcon size={16} className="opacity-60" aria-hidden="true" />
                    <span>Logout</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}