'use client'

import React from 'react'
import { DashboardSidebar } from './dashboard-sidebar'
import { DashboardHeader } from './dashboard-header'
import { useAuth } from '@/lib/auth-context'
import {
    TrendingUp,
    ClipboardList,
    BookMarked,
    User,
    Briefcase,
    Plus,
    Users,
    Shield,
    FileText,
    Search
} from 'lucide-react'

interface DashboardShellProps {
    children: React.ReactNode
}

export function DashboardShell({ children }: DashboardShellProps) {
    const { user, logout } = useAuth()
    const role = user?.role?.toLowerCase() as 'student' | 'company' | 'admin' || 'student'

    const studentLinks = [
        { label: 'Dashboard', href: '/dashboard/student', icon: <TrendingUp className="w-5 h-5" /> },
        { label: 'Browse', href: '/dashboard/student/browse', icon: <Search className="w-5 h-5" /> },
        { label: 'Applications', href: '/dashboard/student/applications', icon: <ClipboardList className="w-5 h-5" /> },
        { label: 'Saved', href: '/dashboard/student/saved', icon: <BookMarked className="w-5 h-5" /> },
        { label: 'Profile', href: '/dashboard/student/profile', icon: <User className="w-5 h-5" /> },
    ]

    const companyLinks = [
        { label: 'Overview', href: '/dashboard/company', icon: <TrendingUp className="w-5 h-5" /> },
        { label: 'My Offers', href: '/dashboard/company/offers', icon: <Briefcase className="w-5 h-5" /> },
        { label: 'Post Offer', href: '/dashboard/company/offers/new', icon: <Plus className="w-5 h-5" /> },
        { label: 'Applications', href: '/dashboard/company/applications', icon: <ClipboardList className="w-5 h-5" /> },
        { label: 'Profile', href: '/dashboard/company/profile', icon: <User className="w-5 h-5" /> },
    ]

    const adminLinks = [
        { label: 'Stats', href: '/dashboard/admin', icon: <TrendingUp className="w-5 h-5" /> },
        { label: 'Companies', href: '/dashboard/admin/companies', icon: <Briefcase className="w-5 h-5" /> },
        { label: 'Users', href: '/dashboard/admin/users', icon: <Users className="w-5 h-5" /> },
        { label: 'Offers', href: '/dashboard/admin/offers', icon: <FileText className="w-5 h-5" /> },
        { label: 'Settings', href: '/dashboard/admin/settings', icon: <Shield className="w-5 h-5" /> },
    ]

    const links = role === 'admin' ? adminLinks : role === 'company' ? companyLinks : studentLinks

    return (
        <div className="flex h-screen bg-background overflow-hidden font-sans">
            <DashboardSidebar
                links={links}
                role={role}
                onLogout={() => logout()}
            />
            <div className="flex flex-col flex-1 overflow-hidden">
                <DashboardHeader />
                <main className="flex-1 overflow-y-auto p-4 md:p-10 custom-scrollbar">
                    <div className="max-w-[1600px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
