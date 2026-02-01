'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import {
  Briefcase,
  TrendingUp,
  User,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'
import type { Offer, Application } from '@/lib/types'
import { cn } from '@/lib/utils'

export default function StudentDashboard() {
  const { user } = useAuth()
  const [offers, setOffers] = useState<Offer[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [profileComplete, setProfileComplete] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const [offersRes, appsRes, profileRes] = await Promise.all([
        apiClient.getOffers(),
        apiClient.getMyApplications(),
        apiClient.getStudentProfile(),
      ])
      if (offersRes.success && offersRes.data) setOffers(offersRes.data)
      if (appsRes.success && appsRes.data) setApplications(appsRes.data)
      if (profileRes.success && profileRes.data) {
        const p = profileRes.data
        const fields = [p.fullName, p.level, p.specialization, p.skills?.length, p.phone, p.cvUrl]
        const filled = fields.filter(Boolean).length
        setProfileComplete(Math.round((filled / fields.length) * 100))
      } else setProfileComplete(0)
      setLoading(false)
    }
    fetchData()
  }, [])

  const appliedOfferIds = new Set(applications.map((a) => a.offerId))
  const displayedOffers = offers.slice(0, 6)

  return (
    <div className="space-y-10 pb-20">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">
            Welcome back, <span className="gradient-text font-black">{user?.email?.split('@')[0] || 'Explorer'}</span>
          </h1>
          <p className="text-muted-foreground text-lg font-medium">
            Discover your next career breakthrough today.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/dashboard/student/applications">
            <Button size="lg" variant="outline" className="h-14 rounded-2xl px-8 border-2 font-black uppercase tracking-widest text-xs hover:bg-muted">
              <Briefcase className="w-5 h-5 mr-3" />
              My Applications
            </Button>
          </Link>
          <Link href="/dashboard/student/profile">
            <Button size="lg" className="h-14 rounded-2xl px-8 gradient-primary text-white shadow-xl shadow-primary/20 border-0 hover:scale-105 transition-all active:scale-95 font-black uppercase tracking-widest text-xs">
              <User className="w-5 h-5 mr-3" />
              Complete Profile
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-10">
        {/* Left Column: Profile & Stats */}
        <div className="lg:col-span-4 space-y-10">
          {/* Profile Strength Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-10 rounded-[2.5rem] border border-border bg-card shadow-sm space-y-8 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-125 transition-transform duration-700" />
            <div className="space-y-3 relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Professional Score</p>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-black gradient-text">{profileComplete}%</span>
              </div>
            </div>
            <div className="space-y-4 relative z-10">
              <div className="w-full h-3 bg-muted rounded-full overflow-hidden border border-border">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${profileComplete}%` }}
                  transition={{ duration: 2, ease: "circOut" }}
                  className="h-full gradient-primary shadow-[0_0_20px_rgba(var(--primary),0.3)]"
                />
              </div>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                {profileComplete < 100
                  ? "Improve your profile strength by adding skills and a professional CV."
                  : "Perfect score! Recruiters are now 4x more likely to find your profile."}
              </p>
            </div>
          </motion.div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: 'Applied', value: applications.length, emoji: '📋', color: 'bg-blue-500' },
              { label: 'Pending', value: applications.filter(a => a.status === 'PENDING').length, emoji: '⏳', color: 'bg-amber-500' },
              { label: 'Accepted', value: applications.filter(a => a.status === 'ACCEPTED').length, emoji: '🏆', color: 'bg-emerald-500' },
              { label: 'Rejected', value: applications.filter(a => a.status === 'REJECTED').length, emoji: '❌', color: 'bg-rose-500' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-[2rem] border border-border bg-card hover:border-primary transition-all duration-300 shadow-sm group hover:-translate-y-1"
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{stat.emoji}</div>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                <p className="text-3xl font-black mt-1">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Trending Opportunities */}
        <div className="lg:col-span-8 space-y-10">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black flex items-center gap-4">
              <TrendingUp className="text-primary w-8 h-8" />
              Hot Opportunities
            </h2>
            <Link href="/dashboard/student/browse">
              <Button variant="ghost" className="font-black text-sm uppercase tracking-widest hover:text-primary group">
                Explore All <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-56 rounded-[2.5rem] bg-muted animate-pulse border border-border" />
              ))}
            </div>
          ) : displayedOffers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 bg-card rounded-[3rem] border-2 border-dashed border-border shadow-sm">
              <Briefcase className="w-16 h-16 text-muted-foreground/10 mb-6" />
              <p className="text-muted-foreground font-bold tracking-tight">No live opportunities at the moment.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {displayedOffers.map((offer, idx) => {
                const applied = appliedOfferIds.has(offer._id)
                return (
                  <motion.div
                    key={offer._id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                    className="p-8 rounded-[2.5rem] border border-border bg-card hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 group relative overflow-hidden flex flex-col justify-between"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/2 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />

                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary/10 text-primary">
                          {offer.type}
                        </span>
                        <div className="p-2 rounded-xl bg-muted group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                          <Briefcase className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-black mb-2 pr-8 group-hover:text-primary transition-colors line-clamp-1 leading-tight">{offer.title}</h3>
                      <p className="text-sm text-muted-foreground font-bold opacity-70 group-hover:opacity-100 transition-opacity">
                        {offer.company?.name || 'Top Company'}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 mt-8">
                      <Link href={`/dashboard/student/browse/${offer._id}`} className="flex-1">
                        <Button
                          className={cn(
                            "w-full h-14 rounded-2xl font-black text-xs uppercase tracking-widest transition-all",
                            applied ? "bg-muted text-muted-foreground" : "gradient-primary text-white shadow-lg shadow-primary/20 hover:scale-[1.03]"
                          )}
                        >
                          {applied ? 'Review Status' : 'Apply Now'}
                        </Button>
                      </Link>
                      <Link href={`/dashboard/student/browse/${offer._id}`}>
                        <Button variant="outline" className="h-14 px-6 rounded-2xl border-2 font-black text-xs uppercase tracking-widest hover:bg-muted">Details</Button>
                      </Link>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
