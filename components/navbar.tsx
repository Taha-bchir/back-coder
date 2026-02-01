'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Rocket, Compass, Phone, LayoutDashboard, Sun, Moon, History } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

const navLinks = [
    { label: 'Home', href: '/', icon: <Rocket className="w-4 h-4" /> },
    { label: 'Explore', href: '/explore', icon: <Compass className="w-4 h-4" /> },
    { label: 'Past Forums', href: '/past-forums', icon: <History className="w-4 h-4" /> },
    { label: 'Contact', href: '/contact', icon: <Phone className="w-4 h-4" /> },
]

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [mounted, setMounted] = useState(false)
    const pathname = usePathname()
    const { user } = useAuth()
    const { theme, setTheme } = useTheme()

    useEffect(() => {
        setMounted(true)
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const toggleMenu = () => setIsOpen(!isOpen)

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
                scrolled
                    ? 'py-3 bg-background/80 backdrop-blur-md border-border shadow-sm'
                    : 'py-5 bg-transparent border-transparent'
            )}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-300 ">
                            <img src="/logo-01.png" alt="LINKED Logo" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-xl font-black tracking-tighter text-foreground hidden sm:block italic group-hover:translate-x-1 transition-transform">
                            LINKED
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link key={link.href} href={link.href}>
                                <Button
                                    variant="ghost"
                                    className={cn(
                                        'relative group px-4 py-2 text-sm font-medium transition-colors',
                                        pathname === link.href ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                                    )}
                                >
                                    {link.label}
                                    {pathname === link.href && (
                                        <motion.div
                                            layoutId="navbar-active"
                                            className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
                                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </Button>
                            </Link>
                        ))}
                    </div>

                    {/* Auth Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        {mounted && (
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                className="rounded-xl"
                            >
                                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                            </Button>
                        )}
                        {user ? (
                            <Link href={`/dashboard/${user.role.toLowerCase()}`}>
                                <Button className="gap-2 gradient-primary text-white border-0 shadow-lg shadow-primary/20 hover:scale-105 transition-transform duration-300">
                                    <LayoutDashboard className="w-4 h-4" />
                                    Dashboard
                                </Button>
                            </Link>
                        ) : (
                            <>
                                <Link href="/auth/login">
                                    <Button variant="ghost" className="text-sm font-medium">Log In</Button>
                                </Link>
                                <Link href="/register">
                                    <Button className="gradient-primary text-white border-0 shadow-lg shadow-primary/20 hover:scale-105 transition-transform duration-300">
                                        Join Now
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <div className="md:hidden flex items-center gap-2">
                        {mounted && (
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                className="rounded-xl"
                            >
                                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                            </Button>
                        )}
                        <Button variant="ghost" size="icon" onClick={toggleMenu} className="hover:bg-accent">
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-border overflow-hidden"
                    >
                        <div className="px-4 py-6 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        'flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-colors',
                                        pathname === link.href ? 'bg-primary/10 text-primary' : 'hover:bg-accent'
                                    )}
                                >
                                    {link.icon}
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-4 border-t border-border flex flex-col gap-3">
                                {user ? (
                                    <Link href={`/dashboard/${user.role.toLowerCase()}`} onClick={() => setIsOpen(false)}>
                                        <Button className="w-full gap-2 gradient-primary text-white">
                                            <LayoutDashboard className="w-4 h-4" />
                                            Dashboard
                                        </Button>
                                    </Link>
                                ) : (
                                    <>
                                        <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                                            <Button variant="outline" className="w-full">Log In</Button>
                                        </Link>
                                        <Link href="/register" onClick={() => setIsOpen(false)}>
                                            <Button className="w-full gradient-primary text-white">Join Now</Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}
