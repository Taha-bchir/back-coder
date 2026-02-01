'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import {
    ClipboardList,
    Users,
    CheckCircle,
    XCircle,
    Clock,
    ExternalLink,
    MessageSquare,
    Search,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'
import type { Application, ApplicationStatus } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export default function CompanyApplicationsPage() {
    const [applications, setApplications] = useState<Application[]>([])
    const [loading, setLoading] = useState(true)
    const [filterStatus, setFilterStatus] = useState<string>('all')
    const [searchQuery, setSearchQuery] = useState('')

    useEffect(() => {
        fetchApplications()
    }, [])

    const fetchApplications = async () => {
        setLoading(true)
        const response = await apiClient.getMyApplications()
        if (response.success && response.data) {
            setApplications(response.data)
        }
        setLoading(false)
    }

    const handleUpdateStatus = async (applicationId: string, status: ApplicationStatus) => {
        const response = await apiClient.updateApplicationStatus({ applicationId, status })
        if (response.success) {
            setApplications(prev => prev.map(app =>
                app._id === applicationId ? { ...app, status } : app
            ))
        } else {
            alert(response.error || 'Failed to update status')
        }
    }

    const filteredApplications = applications.filter(app => {
        const matchesStatus = filterStatus === 'all' || app.status === filterStatus
        const matchesSearch =
            app.studentSnapshot?.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.offer?.title?.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesStatus && (matchesSearch || !searchQuery)
    })

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'ACCEPTED':
                return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 shadow-sm shadow-emerald-500/5'
            case 'REJECTED':
                return 'bg-rose-500/10 text-rose-600 border-rose-500/20'
            default:
                return 'bg-amber-500/10 text-amber-600 border-amber-500/20'
        }
    }

    return (
        <div className="space-y-10 pb-20 text-foreground">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-4xl font-black mb-2 tracking-tight">Applications <span className="gradient-text font-black">Review</span></h1>
                <p className="text-muted-foreground text-lg font-medium">Evaluate talent and manage your recruitment pipeline.</p>
            </motion.div>

            {/* Filters and Search */}
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                <div className="relative w-full md:w-[500px] group">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input
                        placeholder="Search candidates or positions..."
                        className="h-14 pl-14 rounded-2xl bg-card border-border focus:border-primary/50 text-base"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex bg-muted/50 p-1.5 rounded-2xl border border-border shrink-0">
                    {['all', 'PENDING', 'ACCEPTED', 'REJECTED'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={cn(
                                "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300",
                                filterStatus === status
                                    ? "bg-secondary text-white shadow-lg shadow-secondary/20"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {status === 'all' ? 'Universal' : status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Applications List */}
            {loading ? (
                <div className="space-y-6">
                    {[1, 2, 3].map(i => <div key={i} className="h-32 bg-muted/40 animate-pulse rounded-[2.5rem] border border-border" />)}
                </div>
            ) : filteredApplications.length === 0 ? (
                <div className="text-center py-32 rounded-[3.5rem] border-2 border-dashed border-border bg-muted/10">
                    <ClipboardList className="w-20 h-20 mx-auto text-muted-foreground/20 mb-6" />
                    <h3 className="text-2xl font-black mb-2">No applications found</h3>
                    <p className="text-muted-foreground font-medium">Try adjusting your filters or check back later.</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {filteredApplications.map((app, idx) => (
                        <motion.div
                            key={app._id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="p-8 rounded-[2.5rem] border border-border bg-card hover:border-secondary/30 transition-all duration-500 shadow-sm relative group overflow-hidden"
                        >
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                                <div className="flex items-center gap-6 flex-1">
                                    <div className="w-16 h-16 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center text-2xl font-black shadow-inner">
                                        {app.studentSnapshot?.fullName?.charAt(0) || 'C'}
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-2xl font-black tracking-tight leading-none mb-2 group-hover:text-secondary transition-colors truncate">
                                            {app.studentSnapshot?.fullName || 'Anonymous'}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-muted-foreground">
                                            <span className="text-secondary">{app.offer?.title || 'Position'}</span>
                                            <span className="w-1.5 h-1.5 rounded-full bg-border" />
                                            <span className="flex items-center gap-1.5"><Users className="w-4 h-4 opacity-50" /> {app.studentSnapshot?.specialization || 'Generalist'}</span>
                                            <span className="w-1.5 h-1.5 rounded-full bg-border" />
                                            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 opacity-50" /> {new Date(app.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-4">
                                    <span className={cn("px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border", getStatusStyle(app.status))}>
                                        {app.status}
                                    </span>

                                    <div className="flex gap-2">
                                        {app.status === 'PENDING' && (
                                            <>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="h-12 px-6 rounded-xl border-2 font-black text-xs uppercase tracking-widest text-emerald-600 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all"
                                                    onClick={() => handleUpdateStatus(app._id, 'ACCEPTED')}
                                                >
                                                    <CheckCircle className="w-4 h-4 mr-2" /> Approve
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="h-12 px-6 rounded-xl border-2 font-black text-xs uppercase tracking-widest text-rose-600 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all"
                                                    onClick={() => handleUpdateStatus(app._id, 'REJECTED')}
                                                >
                                                    <XCircle className="w-4 h-4 mr-2" /> Decline
                                                </Button>
                                            </>
                                        )}
                                        <Button size="icon" variant="ghost" className="h-12 w-12 rounded-xl bg-muted/50 hover:bg-muted font-black">
                                            <MessageSquare className="w-5 h-5 text-muted-foreground" />
                                        </Button>
                                        <Link href={`/dashboard/student/browse/${app.offer?._id || ''}`}>
                                            <Button size="icon" variant="ghost" className="h-12 w-12 rounded-xl bg-muted/50 hover:bg-muted font-black">
                                                <ExternalLink className="w-5 h-5 text-muted-foreground" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    )
}
