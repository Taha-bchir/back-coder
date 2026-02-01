'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import {
    ClipboardList,
    CheckCircle,
    XCircle,
    Clock,
    Building2,
    Calendar,
    FileText,
    ChevronRight,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'
import type { Application } from '@/lib/types'
import { cn } from '@/lib/utils'

export default function ApplicationsPage() {
    const { user } = useAuth()
    const [applications, setApplications] = useState<Application[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedStatus, setSelectedStatus] = useState<string>('all')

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

    const filteredApplications = applications.filter(app =>
        selectedStatus === 'all' || app.status === selectedStatus
    )

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'ACCEPTED':
                return <CheckCircle className="w-6 h-6 text-emerald-500" />
            case 'REJECTED':
                return <XCircle className="w-6 h-6 text-rose-500" />
            default:
                return <Clock className="w-6 h-6 text-amber-500" />
        }
    }

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'ACCEPTED':
                return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
            case 'REJECTED':
                return 'bg-rose-500/10 text-rose-600 border-rose-500/20'
            default:
                return 'bg-amber-500/10 text-amber-600 border-amber-500/20'
        }
    }

    const stats = {
        total: applications.length,
        pending: applications.filter(a => a.status === 'PENDING').length,
        accepted: applications.filter(a => a.status === 'ACCEPTED').length,
        rejected: applications.filter(a => a.status === 'REJECTED').length,
    }

    return (
        <div className="space-y-10 pb-20 text-foreground">
            {/* Header Area */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-6"
            >
                <div>
                    <h1 className="text-4xl font-black tracking-tight mb-2">
                        My <span className="gradient-text font-black">Applications</span>
                    </h1>
                    <p className="text-lg font-medium text-muted-foreground">
                        Track your recruitment journey and response status.
                    </p>
                </div>
                <div className="flex bg-muted/50 p-1.5 rounded-2xl border border-border">
                    {['all', 'PENDING', 'ACCEPTED', 'REJECTED'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setSelectedStatus(status)}
                            className={cn(
                                "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300",
                                selectedStatus === status
                                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Stats Overview */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid md:grid-cols-4 gap-6"
            >
                {[
                    { label: 'Total', value: stats.total, icon: <ClipboardList className="w-6 h-6" />, color: 'from-blue-500/10 to-transparent' },
                    { label: 'Pending', value: stats.pending, icon: <Clock className="w-6 h-6" />, color: 'from-amber-500/10 to-transparent' },
                    { label: 'Accepted', value: stats.accepted, icon: <CheckCircle className="w-6 h-6" />, color: 'from-emerald-500/10 to-transparent' },
                    { label: 'Rejected', value: stats.rejected, icon: <XCircle className="w-6 h-6" />, color: 'from-rose-500/10 to-transparent' },
                ].map((stat, idx) => (
                    <div
                        key={idx}
                        className="p-8 rounded-[2.5rem] border border-border bg-card relative overflow-hidden group shadow-sm transition-all hover:shadow-xl"
                    >
                        <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", stat.color)} />
                        <div className="relative z-10 flex items-center justify-between mb-4">
                            <div className="p-3 rounded-2xl bg-muted text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                {stat.icon}
                            </div>
                        </div>
                        <div className="relative z-10">
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                            <p className="text-4xl font-black mt-1">{loading ? '...' : stat.value}</p>
                        </div>
                    </div>
                ))}
            </motion.div>

            {/* Applications List */}
            {loading ? (
                <div className="space-y-6">
                    {[1, 2].map((i) => (
                        <div key={i} className="h-48 rounded-[2.5rem] bg-muted animate-pulse border border-border" />
                    ))}
                </div>
            ) : filteredApplications.length === 0 ? (
                <div className="text-center py-32 rounded-[3.5rem] border-2 border-dashed border-border bg-muted/10">
                    <ClipboardList className="w-20 h-20 mx-auto text-muted-foreground/20 mb-6" />
                    <h3 className="text-2xl font-black mb-2">No applications yet</h3>
                    <p className="text-muted-foreground font-medium mb-10">You haven&apos;t applied to any opportunities with this status.</p>
                    <Link href="/dashboard/student/browse">
                        <Button className="h-14 px-10 rounded-2xl gradient-primary text-white font-black shadow-xl shadow-primary/20 border-0">
                            Discover Opportunities
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="grid gap-6">
                    {filteredApplications.map((application, idx) => (
                        <motion.div
                            key={application._id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="p-8 md:p-10 rounded-[2.5rem] border border-border bg-card hover:border-primary/30 transition-all duration-500 shadow-sm relative group overflow-hidden"
                        >
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative z-10">
                                <div className="space-y-4 flex-1">
                                    <div className="flex items-center gap-4">
                                        <div className={cn("p-2 rounded-lg bg-muted", application.status === 'ACCEPTED' ? 'text-emerald-500' : application.status === 'REJECTED' ? 'text-rose-500' : 'text-amber-500')}>
                                            {getStatusIcon(application.status)}
                                        </div>
                                        <h3 className="text-2xl font-black tracking-tight group-hover:text-primary transition-colors">
                                            {application.offer?.title || 'Position Title'}
                                        </h3>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-bold text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <Building2 className="w-4 h-4 text-primary/50" />
                                            <span>{application.offer?.company?.name || 'Top Company'}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-primary/50" />
                                            <span>Applied on {new Date(application.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-muted text-muted-foreground">
                                            {application.offer?.type || 'Listing'}
                                        </span>
                                        <span className={cn("px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] border shadow-sm", getStatusStyle(application.status))}>
                                            {application.status}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <Link href={`/dashboard/student/browse/${application.offer?._id || ''}`} className="flex-1 md:flex-none">
                                        <Button variant="outline" className="w-full h-14 rounded-2xl border-2 font-black gap-3 hover:bg-muted transition-all">
                                            <FileText className="w-5 h-5" />
                                            Details
                                        </Button>
                                    </Link>
                                    <Button variant="ghost" className="hidden md:flex h-14 w-14 rounded-2xl bg-muted/30 hover:bg-muted font-black group-hover:text-primary transition-all">
                                        <ChevronRight className="w-5 h-5" />
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    )
}
