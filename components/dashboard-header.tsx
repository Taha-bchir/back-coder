'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Bell, Search, User, LogOut, ChevronRight, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/lib/auth-context'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export function DashboardHeader() {
    const { user, logout } = useAuth()
    const pathname = usePathname()

    // Generate breadcrumbs from pathname
    const paths = pathname.split('/').filter(p => p)
    const breadcrumbs = paths.map((path, index) => {
        const href = `/${paths.slice(0, index + 1).join('/')}`
        const label = path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' ')
        const isActive = index === paths.length - 1
        return { label, href, isActive }
    })

    return (
        <header className="sticky top-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur-md">
            <div className="flex h-16 items-center justify-between px-4 md:px-8">
                {/* Breadcrumbs / Page Title */}
                <div className="flex items-center gap-2 overflow-hidden">
                    <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
                        <Home className="w-4 h-4" />
                    </Link>
                    <ChevronRight className="w-4 h-4 text-muted-foreground hidden sm:block" />
                    <nav className="flex items-center gap-1 text-sm font-medium">
                        {breadcrumbs.map((crumb, idx) => (
                            <React.Fragment key={crumb.href}>
                                {idx > 0 && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
                                {crumb.isActive ? (
                                    <span className="truncate max-w-[150px] sm:max-w-none text-foreground font-semibold">
                                        {crumb.label}
                                    </span>
                                ) : (
                                    <Link
                                        href={crumb.href}
                                        className="truncate max-w-[100px] sm:max-w-none text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {crumb.label}
                                    </Link>
                                )}
                            </React.Fragment>
                        ))}
                    </nav>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-2 sm:gap-4">
                    <div className="hidden md:flex relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="h-9 w-64 bg-muted/50 border border-transparent focus:border-primary/50 focus:bg-background rounded-full pl-10 pr-4 text-sm transition-all outline-none"
                        />
                    </div>

                    <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
                    </Button>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 overflow-hidden border border-border/50 hover:border-primary/50 transition-colors">
                                <div className="h-full w-full gradient-primary flex items-center justify-center text-white font-bold">
                                    {user?.email?.[0].toUpperCase() || 'U'}
                                </div>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56 mt-2">
                            <DropdownMenuLabel className="font-normal">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">{user?.email}</p>
                                    <p className="text-xs leading-none text-muted-foreground capitalize">
                                        {user?.role} Account
                                    </p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <Link href={`/dashboard/${user?.role.toLowerCase()}/profile`}>
                                <DropdownMenuItem className="cursor-pointer">
                                    <User className="mr-2 h-4 w-4" />
                                    <span>My Profile</span>
                                </DropdownMenuItem>
                            </Link>
                            <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive" onClick={() => logout()}>
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Log out</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    )
}
