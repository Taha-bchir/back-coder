'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
    Building2,
    Calendar,
    Briefcase,
    ChevronLeft,
    Send,
    ShieldCheck,
    Globe,
    MapPin,
    Clock,
    CheckCircle2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { apiClient } from '@/lib/api-client'
import type { Offer } from '@/lib/types'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function OfferDetailsPage() {
    const params = useParams()
    const router = useRouter()
    const offerId = params.id as string
    const [offer, setOffer] = useState<Offer | null>(null)
    const [loading, setLoading] = useState(true)
    const [applying, setApplying] = useState(false)

    useEffect(() => {
        if (offerId) {
            fetchOffer()
        }
    }, [offerId])

    const fetchOffer = async () => {
        setLoading(true)
        const response = await apiClient.getOffer(offerId)
        if (response.success && response.data) {
            setOffer(response.data)
        }
        setLoading(false)
    }

    const handleApply = async () => {
        setApplying(true)
        const response = await apiClient.applyToOffer({ offerId })
        setApplying(false)
        if (response.success) {
            alert('Application submitted successfully!')
            router.push('/dashboard/student/applications')
        } else {
            alert(response.error || 'Failed to apply')
        }
    }

    if (loading) {
        return (
            <div className="space-y-8 animate-pulse">
                <div className="h-10 bg-muted rounded-xl w-32" />
                <div className="h-64 bg-muted rounded-[3rem]" />
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 h-96 bg-muted rounded-[3rem]" />
                    <div className="h-96 bg-muted rounded-[3rem]" />
                </div>
            </div>
        )
    }

    if (!offer) {
        return (
            <div className="text-center py-20">
                <div className="mb-6 inline-flex p-6 rounded-full bg-muted/50">
                    <Briefcase className="w-12 h-12 text-muted-foreground/30" />
                </div>
                <h2 className="text-2xl font-black mb-4">Listing not found</h2>
                <Link href="/dashboard/student/browse">
                    <Button variant="outline" className="rounded-xl border-2">Back to Browse</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-10 pb-20">
            {/* Navigation & Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <Link href="/dashboard/student/browse">
                    <Button variant="ghost" className="rounded-xl gap-2 font-bold hover:bg-muted group">
                        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        Back to Opportunities
                    </Button>
                </Link>
                <div className="flex items-center gap-3">
                    <Button
                        disabled={applying}
                        onClick={handleApply}
                        className="rounded-2xl h-14 px-8 gradient-primary text-white font-black shadow-xl shadow-primary/20 border-0 hover:scale-105 transition-all active:scale-95"
                    >
                        {applying ? "Connecting..." : <><Send className="w-5 h-5 mr-3" /> Apply for this Position</>}
                    </Button>
                </div>
            </div>

            {/* Main Content Layout */}
            <div className="grid lg:grid-cols-12 gap-10">
                {/* Left Column: Offer Content */}
                <div className="lg:col-span-8 space-y-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-10 md:p-14 rounded-[3rem] border border-border bg-card shadow-sm space-y-10 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/2 rounded-full -mr-32 -mt-32" />

                        <div className="space-y-6 relative z-10">
                            <div className="flex flex-wrap items-center gap-4">
                                <span className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-primary text-white shadow-lg shadow-primary/20">
                                    {offer.type}
                                </span>
                                <span className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-muted text-muted-foreground border border-border">
                                    <Clock className="w-4 h-4" />
                                    Active Listing
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[0.9] md:leading-[1.1]">
                                {offer.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-muted-foreground font-bold">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-primary">
                                        <Building2 className="w-5 h-5" />
                                    </div>
                                    <span>{offer.company?.name || 'Top Company'}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-primary">
                                        <Calendar className="w-5 h-5" />
                                    </div>
                                    <span>Forum {offer.forumEdition?.title || 'Edition'}</span>
                                </div>
                            </div>
                        </div>

                        <div className="h-px bg-border/50" />

                        <div className="space-y-8 relative z-10">
                            <div className="prose prose-lg dark:prose-invert max-w-none">
                                <h3 className="text-2xl font-black mb-6">Opportunity Description</h3>
                                <p className="text-muted-foreground font-medium leading-relaxed whitespace-pre-line">
                                    {offer.description}
                                </p>
                            </div>

                            {/* Skills/Requirements section if needed */}
                            <div className="space-y-6 pt-10 border-t border-border/50">
                                <h3 className="text-2xl font-black">Role Requirements</h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {[
                                        "Problem solving & analytical thinking",
                                        "Ability to work in a collaborative team",
                                        "Strong communication skills",
                                        "Passion for innovation and learning"
                                    ].map((req, i) => (
                                        <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-muted/30 border border-transparent hover:border-primary/20 transition-all">
                                            <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                                            <span className="font-bold text-sm">{req}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column: Sidebar Info */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Company Card */}
                    <div className="p-10 rounded-[3rem] border border-border bg-card shadow-sm space-y-10 relative overflow-hidden group text-foreground">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="space-y-8 relative z-10">
                            <div className="w-20 h-20 rounded-[2rem] gradient-primary flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-primary/20">
                                {offer.company?.name?.[0].toUpperCase() || 'C'}
                            </div>
                            <div>
                                <h3 className="text-2xl font-black">{offer.company?.name || 'The Company'}</h3>
                                <p className="text-muted-foreground font-bold text-sm uppercase tracking-widest mt-1">Official Forum Partner</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-sm font-bold opacity-70">
                                    <Globe className="w-5 h-5 text-primary" />
                                    <span>corporate.website.com</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm font-bold opacity-70">
                                    <MapPin className="w-5 h-5 text-primary" />
                                    <span>Sfax Technopark, Tunisia</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm font-bold opacity-70">
                                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                                    <span>Verified Partnership</span>
                                </div>
                            </div>

                            <Button variant="outline" className="w-full h-14 rounded-2xl border-2 font-black tracking-wide hover:bg-muted transition-colors">
                                View Company Profile
                            </Button>
                        </div>
                    </div>

                    {/* Trust Banner */}
                    <div className="p-10 rounded-[3rem] bg-slate-900 text-white shadow-2xl space-y-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 rounded-full -mr-24 -mt-24" />
                        <h3 className="text-2xl font-black relative z-10">Application <span className="text-primary italic">Secure</span></h3>
                        <p className="text-white/60 font-medium relative z-10">
                            Your application is sent directly to the HR team through our official forum platform. Your personal data is protected and only visible to authorized recruiters.
                        </p>
                        <div className="pt-6 border-t border-white/10 relative z-10">
                            <p className="text-[10px] font-black uppercase tracking-widest text-primary/80">Platform Verified</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
