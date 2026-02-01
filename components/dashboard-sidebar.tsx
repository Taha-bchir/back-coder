'use client'

import React from "react"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { LogOut, Menu, X, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

interface SidebarLink {
  label: string
  href: string
  icon: React.ReactNode
}

interface DashboardSidebarProps {
  links: SidebarLink[]
  role: 'student' | 'company' | 'admin'
  onLogout?: () => void
}

export function DashboardSidebar({
  links,
  role,
  onLogout,
}: DashboardSidebarProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const roleGradients: Record<string, string> = {
    student: 'linear-gradient(to right, #EE75AD, #F6DB90)',
    company: 'linear-gradient(to right, #F26769, #FAAC68)',
    admin: 'linear-gradient(to right, #F26769, #FAAC68)',
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setOpen(!open)}
          className="rounded-full bg-card shadow-lg"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isMobile && !open ? -280 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed left-0 top-0 z-40 h-full w-72 border-r border-border bg-card/60 backdrop-blur-xl flex flex-col md:static md:translate-x-0 transition-colors"
      >
        {/* Header */}
        <div className="p-8 space-y-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden shadow-lg transition-transform group-hover:scale-105"
            >
              <img src="/logo-01.png" alt="LINKED Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tighter italic">LINKED</h2>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-50">
                {role} Portal
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-4 space-y-8 overflow-y-auto overflow-x-hidden">
          <div className="space-y-1">
            <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-4">
              Main Menu
            </p>
            {links.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link key={link.href} href={link.href}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      'relative group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-semibold mb-1',
                      isActive
                        ? 'text-white shadow-lg shadow-primary/10'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    )}
                    style={isActive ? { background: roleGradients[role] } : {}}
                    onClick={() => setOpen(false)}
                  >
                    <div className={cn(
                      "w-5 h-5 flex items-center justify-center transition-transform group-hover:scale-110",
                      isActive ? "text-white" : "text-muted-foreground group-hover:text-primary"
                    )}>
                      {link.icon}
                    </div>
                    {link.label}

                    {isActive && (
                      <motion.div
                        layoutId="active-nav-indicator"
                        className="absolute right-2 w-1.5 h-1.5 rounded-full bg-white/40"
                      />
                    )}
                  </motion.div>
                </Link>
              )
            })}
          </div>

          <div className="space-y-1 pt-4">
            <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-4">
              Preferences
            </p>
            <Link href="/" onClick={() => setOpen(false)}>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all group">
                <Home className="w-5 h-5 group-hover:text-primary transition-colors" />
                Back to Site
              </div>
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6">
          <Button
            variant="ghost"
            className="w-full justify-start gap-4 h-12 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-all group"
            onClick={onLogout}
          >
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center group-hover:bg-destructive/10">
              <LogOut className="w-4 h-4" />
            </div>
            <span className="font-bold">Sign Out</span>
          </Button>
        </div>
      </motion.aside>

      {/* Mobile Overlay */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      )}
    </>
  )
}
