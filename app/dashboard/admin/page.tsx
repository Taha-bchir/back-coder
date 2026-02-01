'use client'

import { motion } from 'framer-motion'
import {
  Users,
  ShieldAlert,
  AlertCircle,
  BarChart3,
  CheckCircle,
  UserCheck,
  Building,
  Briefcase,
  Building2,
  ChevronRight,
  Settings,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'
import type { AdminStatsResponse } from '@/lib/types'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function AdminDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState<AdminStatsResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    setLoading(true)
    try {
      const response = await apiClient.getAdminStats()
      if (response.success && response.data) {
        setStats(response.data)
      }
    } catch (err) {
      console.error("Failed to fetch admin stats", err)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: <Users className="w-6 h-6" />, color: 'from-blue-500/20 to-transparent' },
    { label: 'Verified Students', value: stats?.totalStudents || 0, icon: <UserCheck className="w-6 h-6" />, color: 'from-emerald-500/20 to-transparent' },
    { label: 'Partners', value: stats?.totalCompanies || 0, icon: <Building className="w-6 h-6" />, color: 'from-purple-500/20 to-transparent' },
    { label: 'Active Offers', value: stats?.totalOffers || 0, icon: <Briefcase className="w-6 h-6" />, color: 'from-orange-500/20 to-transparent' },
    { label: 'Pending Review', value: stats?.pendingCompanies || 0, icon: <AlertCircle className="w-6 h-6" />, color: 'from-rose-500/20 to-transparent', alert: (stats?.pendingCompanies || 0) > 0 },
  ]

  return (
    <div className="space-y-10 text-foreground">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">
            System <span className="gradient-text font-black">Control</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Monitor activity and manage platform resources
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary/10 border border-primary/20 text-primary text-sm font-black uppercase tracking-widest shadow-sm">
            <ShieldAlert className="w-4 h-4" /> Admin Access
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {loading ? (
          Array(5).fill(0).map((_, i) => (
            <div key={i} className="h-40 bg-muted/40 rounded-[2rem] animate-pulse border border-border" />
          ))
        ) : (
          statCards.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "p-8 rounded-[2rem] border relative overflow-hidden group shadow-sm transition-all hover:shadow-xl",
                stat.alert ? "bg-rose-500/5 border-rose-500/20" : "bg-card border-border"
              )}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", stat.color)} />
              <div className="relative z-10 flex items-center justify-between mb-4">
                <div className={cn(
                  "p-3 rounded-2xl bg-muted transition-all duration-500",
                  stat.alert ? "bg-rose-500/10 text-rose-600" : "text-primary group-hover:bg-primary group-hover:text-white"
                )}>
                  {stat.icon}
                </div>
              </div>
              <div className="relative z-10">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{stat.label}</p>
                <p className="text-4xl font-black mt-1">{stat.value}</p>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-8">
          <div className="p-10 rounded-[2.5rem] border border-border bg-card shadow-sm space-y-8 min-h-[400px]">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black">Performance Trends</h2>
              <div className="bg-muted px-4 py-2 rounded-xl text-xs font-bold font-sans outline-none cursor-pointer border-none ring-0">
                Real-time Data
              </div>
            </div>
            <div className="h-64 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-[2rem] bg-muted/20">
              <BarChart3 className="w-12 h-12 mb-4 opacity-10" />
              <p className="font-bold text-sm tracking-wide uppercase opacity-30">Analytical insight visualization</p>
            </div>
          </div>

          <div className="p-10 rounded-[2.5rem] border border-border bg-card shadow-sm space-y-8">
            <h2 className="text-2xl font-black">Escalated Actions</h2>
            <div className="space-y-4">
              {stats?.pendingCompanies ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col md:flex-row items-center justify-between p-8 rounded-[2.5rem] bg-rose-500/5 border border-rose-500/10 gap-6">
                  <div className="flex items-center gap-6">
                    <div className="p-5 rounded-2xl bg-rose-500/10 text-rose-600">
                      <Building className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-xl font-black text-rose-950 dark:text-rose-100">{stats.pendingCompanies} Companies Pending Review</p>
                      <p className="text-muted-foreground font-medium">New registrations require immediate validation.</p>
                    </div>
                  </div>
                  <Link href="/dashboard/admin/companies" className="w-full md:w-auto">
                    <Button className="w-full md:w-auto h-14 px-8 bg-rose-600 hover:bg-rose-700 text-white font-black rounded-2xl shadow-lg shadow-rose-600/20 border-0">Review Pending</Button>
                  </Link>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 bg-emerald-500/5 border border-dashed border-emerald-500/20 rounded-[2.5rem]">
                  <CheckCircle className="w-12 h-12 mb-4 text-emerald-500 opacity-30" />
                  <p className="font-bold text-emerald-900/40 tracking-widest uppercase text-xs">System Status: Optimal</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="p-10 rounded-[2.5rem] border border-border bg-card shadow-sm space-y-8">
            <h3 className="text-xl font-black">Management</h3>
            <div className="space-y-3">
              {[
                { label: 'Partnerships', href: '/dashboard/admin/companies', icon: <Building2 className="w-5 h-5" /> },
                { label: 'User Directory', href: '/dashboard/admin/users', icon: <Users className="w-5 h-5" /> },
                { label: 'Marketplace', href: '/dashboard/admin/offers', icon: <Briefcase className="w-5 h-5" /> },
                { label: 'Security Logs', href: '/dashboard/admin/moderation', icon: <ShieldAlert className="w-5 h-5" /> },
                { label: 'Settings', href: '/dashboard/admin/settings', icon: <Settings className="w-5 h-5" /> },
              ].map((action, idx) => (
                <Link key={idx} href={action.href}>
                  <Button variant="ghost" className="w-full h-14 justify-start gap-4 rounded-2xl px-6 hover:bg-muted font-bold transition-all group">
                    <div className="p-2 rounded-lg bg-muted group-hover:bg-primary group-hover:text-white transition-colors">
                      {action.icon}
                    </div>
                    {action.label}
                    <ChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                  </Button>
                </Link>
              ))}
            </div>
          </div>

          <div className="p-10 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl space-y-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-32 -mt-32 group-hover:scale-110 transition-transform duration-1000" />
            <div className="space-y-2 relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Infrastructure</p>
              <h3 className="text-3xl font-black">Platform Health</h3>
            </div>
            <div className="space-y-6 relative z-10">
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-black uppercase tracking-wider text-white/40">
                  <span>API Load</span>
                  <span>12%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '12%' }} className="h-full bg-emerald-500" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-black uppercase tracking-wider text-white/40">
                  <span>Database</span>
                  <span>Optimal</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} className="h-full bg-emerald-500" />
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-white/10 relative z-10">
              <p className="text-[10px] font-bold text-white/30 italic">Automated system monitoring active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
