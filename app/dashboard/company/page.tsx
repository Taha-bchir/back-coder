'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import {
  Users,
  Briefcase,
  Eye,
  CheckCircle,
  Plus,
  ChevronRight,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'
import type { Offer, Application } from '@/lib/types'
import { cn } from '@/lib/utils'

export default function CompanyDashboard() {
  const { user } = useAuth()
  const [offers, setOffers] = useState<Offer[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const [offersRes, appsRes] = await Promise.all([
        apiClient.getOffers({ mine: true }),
        apiClient.getMyApplications(),
      ])
      if (offersRes.success && offersRes.data) setOffers(offersRes.data)
      if (appsRes.success && appsRes.data) setApplications(appsRes.data)
      setLoading(false)
    }
    fetchData()
  }, [])

  const activeOffers = offers.filter((o) => o.isActive)

  const handleUpdateStatus = async (applicationId: string, status: string) => {
    const response = await apiClient.updateApplicationStatus({ applicationId, status: status as any })
    if (response.success) {
      setApplications(prev => prev.map(app =>
        app._id === applicationId ? { ...app, status: status as any } : app
      ))
    } else {
      alert(response.error || 'Failed to update status')
    }
  }

  return (
    <div className="space-y-8 text-foreground">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">
            Company <span className="gradient-text font-black">Portal</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage your opportunities and find top talent
          </p>
        </div>
        <Link href="/dashboard/company/offers/new">
          <Button size="lg" className="rounded-xl px-8 gradient-primary text-white shadow-lg shadow-primary/20 border-0 hover:scale-105 transition-transform font-bold">
            <Plus className="w-4 h-4 mr-2" />
            Post New Offer
          </Button>
        </Link>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid md:grid-cols-4 gap-6"
      >
        {[
          { label: 'Active Offers', value: activeOffers.length, icon: <Briefcase className="w-6 h-6" />, color: 'from-orange-500/20 to-transparent' },
          { label: 'Applicants', value: applications.length, icon: <Users className="w-6 h-6" />, color: 'from-blue-500/20 to-transparent' },
          { label: 'Total Listings', value: offers.length, icon: <Eye className="w-6 h-6" />, color: 'from-purple-500/20 to-transparent' },
          { label: 'Hired/Accepted', value: applications.filter((a) => a.status === 'ACCEPTED').length, icon: <CheckCircle className="w-6 h-6" />, color: 'from-emerald-500/20 to-transparent' },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="p-8 rounded-[2rem] border border-border bg-card relative overflow-hidden group shadow-sm transition-all hover:shadow-xl"
          >
            <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", stat.color)} />
            <div className="relative z-10 flex items-center justify-between mb-4">
              <div className="p-3 rounded-2xl bg-muted text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                {stat.icon}
              </div>
            </div>
            <div className="relative z-10">
              <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              <p className="text-4xl font-black mt-1">{loading ? '...' : stat.value}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Main Section */}
      <div className="grid lg:grid-cols-12 gap-8">
        {/* Table Area */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black">Live Listings</h2>
            <Link href="/dashboard/company/offers">
              <Button variant="link" className="font-bold text-primary">Manage all →</Button>
            </Link>
          </div>

          {loading ? (
            <div className="rounded-3xl border border-border bg-card p-8 space-y-4">
              {[1, 2, 3].map((i) => <div key={i} className="h-16 bg-muted rounded-2xl animate-pulse" />)}
            </div>
          ) : offers.length === 0 ? (
            <div className="text-center py-24 rounded-[3rem] border-2 border-dashed border-border bg-muted/10">
              <Briefcase className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
              <h3 className="text-xl font-bold mb-2">Build your team</h3>
              <p className="text-muted-foreground font-medium mb-8">Post your first internship or job offer to start receiving applications.</p>
              <Link href="/dashboard/company/offers/new">
                <Button className="rounded-xl px-10 h-14 gradient-primary text-white font-black shadow-xl shadow-primary/20 border-0">
                  Create First Offer
                </Button>
              </Link>
            </div>
          ) : (
            <div className="rounded-[2.5rem] border border-border bg-card overflow-hidden shadow-sm text-foreground">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-muted/50">
                      <th className="px-8 py-6 text-left text-xs font-black uppercase tracking-widest text-muted-foreground">Listing</th>
                      <th className="px-8 py-6 text-left text-xs font-black uppercase tracking-widest text-muted-foreground">Type</th>
                      <th className="px-8 py-6 text-center text-xs font-black uppercase tracking-widest text-muted-foreground">Status</th>
                      <th className="px-8 py-6 text-right text-xs font-black uppercase tracking-widest text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {offers.map((offer, idx) => (
                      <motion.tr
                        key={offer._id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + idx * 0.05 }}
                        className="hover:bg-muted/30 transition-colors group"
                      >
                        <td className="px-8 py-6">
                          <Link href={`/dashboard/company/offers/${offer._id}`}>
                            <p className="font-black text-lg group-hover:text-primary transition-colors">
                              {offer.title}
                            </p>
                          </Link>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-1 opacity-70">
                            {new Date(offer.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}
                          </p>
                        </td>
                        <td className="px-8 py-6">
                          <span className="inline-block px-3 py-1 rounded-full text-[10px] font-black tracking-widest bg-primary/10 text-primary uppercase">
                            {offer.type}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-center">
                          <span
                            className={cn(
                              "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm",
                              offer.isActive
                                ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            <div className={cn("w-1.5 h-1.5 rounded-full", offer.isActive ? "bg-emerald-500 animate-pulse" : "bg-muted-foreground")} />
                            {offer.isActive ? 'Active' : 'Draft'}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <Link href={`/dashboard/company/offers/${offer._id}`}>
                            <Button size="sm" variant="ghost" className="rounded-xl font-bold hover:bg-primary/10 hover:text-primary">
                              Details
                            </Button>
                          </Link>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Info area */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-8 rounded-[2.5rem] border border-border bg-card shadow-sm space-y-8">
            <h3 className="text-xl font-black">Recent Candidates</h3>
            <div className="space-y-4">
              {applications.slice(0, 4).map((app) => (
                <motion.div
                  key={app._id}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30 border border-transparent hover:border-primary/20 transition-all cursor-pointer group text-foreground"
                >
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white font-black text-xl shadow-lg relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/20" />
                    <span className="relative z-10">{app.studentSnapshot?.fullName?.[0].toUpperCase() || 'C'}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold truncate group-hover:text-primary transition-colors">{app.studentSnapshot?.fullName || 'Anonymous'}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest truncate max-w-[100px]">{app.offer?.title || 'Position'}</p>
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest",
                        app.status === 'ACCEPTED' ? "bg-emerald-500/10 text-emerald-600" :
                          app.status === 'REJECTED' ? "bg-rose-500/10 text-rose-600" :
                            "bg-amber-500/10 text-amber-600"
                      )}>
                        {app.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {app.status === 'PENDING' ? (
                      <>
                        <Button
                          onClick={(e) => { e.preventDefault(); handleUpdateStatus(app._id, 'ACCEPTED'); }}
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 rounded-lg hover:bg-emerald-500 hover:text-white"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                        <Button
                          onClick={(e) => { e.preventDefault(); handleUpdateStatus(app._id, 'REJECTED'); }}
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 rounded-lg hover:bg-rose-500 hover:text-white"
                        >
                          <ChevronRight className="w-4 h-4 rotate-90" />
                        </Button>
                      </>
                    ) : (
                      <Link href="/dashboard/company/applications">
                        <Button size="icon" variant="ghost" className="rounded-full h-8 w-8 hover:bg-primary hover:text-white transition-colors">
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </motion.div>
              ))}
              {applications.length === 0 && !loading && (
                <div className="text-center py-8">
                  <Users className="w-10 h-10 mx-auto text-muted-foreground/20 mb-3" />
                  <p className="text-sm text-muted-foreground font-medium">Waiting for first applicant...</p>
                </div>
              )}
            </div>
            {applications.length > 4 && (
              <Link href="/dashboard/company/applications">
                <Button variant="outline" className="w-full rounded-2xl h-12 font-bold border-2">Review All Candidates</Button>
              </Link>
            )}
          </div>

          <div className="p-8 rounded-[2.5rem] bg-primary text-white shadow-xl shadow-primary/20 space-y-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
            <h3 className="text-xl font-black relative z-10">Quick Analytics</h3>
            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-sm font-medium text-white/70">Conversion Rate</span>
                <span className="font-bold">12.5%</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-sm font-medium text-white/70">Avg. Response Time</span>
                <span className="font-bold">2 days</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm font-medium text-white/70">Profile Views</span>
                <span className="font-bold">1,240</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
