'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import {
    BookMarked,
    Trash2,
    ExternalLink,
    Building2,
    Calendar,
    Bookmark,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { cn } from '@/lib/utils'

export default function SavedOffersPage() {
    const { logout } = useAuth()
    // Mock data - replace with real API call
    const [savedOffers, setSavedOffers] = useState([
        {
            id: '1',
            title: 'Full Stack Developer Internship',
            company: 'TechCorp',
            type: 'PFE',
            savedAt: '2024-01-15',
            description: 'Looking for a talented full stack developer to join our team...',
        },
        {
            id: '2',
            title: 'Backend Engineer',
            company: 'StartupXYZ',
            type: 'SUMMER',
            savedAt: '2024-01-14',
            description: 'Build scalable backend systems with modern technologies...',
        },
    ])

    const handleRemove = (id: string) => {
        setSavedOffers(savedOffers.filter(offer => offer.id !== id))
    }

    return (
        <div className="space-y-10 pb-20 text-foreground">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-6"
            >
                <div>
                    <h1 className="text-4xl font-black tracking-tight mb-2">
                        Saved <span className="gradient-text font-black">Opportunities</span>
                    </h1>
                    <p className="text-lg font-medium text-muted-foreground">
                        Your bookmarked listings and interesting roles.
                    </p>
                </div>
                <div className="flex bg-muted/50 p-4 rounded-2xl border border-border">
                    <p className="text-xs font-black uppercase tracking-widest text-primary">
                        {savedOffers.length} Listings Total
                    </p>
                </div>
            </motion.div>

            {/* Saved Offers Grid */}
            {savedOffers.length === 0 ? (
                <div className="text-center py-32 rounded-[3.5rem] border-2 border-dashed border-border bg-muted/10">
                    <BookMarked className="w-20 h-20 mx-auto text-muted-foreground/20 mb-6" />
                    <h3 className="text-2xl font-black mb-2">No bookmarks found</h3>
                    <p className="text-muted-foreground font-medium mb-10">You haven&apos;t saved any opportunities yet.</p>
                    <Link href="/dashboard/student/browse">
                        <Button className="h-14 px-10 rounded-2xl gradient-primary text-white font-black shadow-xl shadow-primary/20 border-0">
                            Discover Opportunities
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {savedOffers.map((offer, idx) => (
                        <motion.div
                            key={offer.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="group p-8 rounded-[2.5rem] border border-border bg-card hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 flex flex-col justify-between"
                        >
                            <div className="space-y-6">
                                <div className="flex items-start justify-between">
                                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                                        <BookMarked className="w-7 h-7" />
                                    </div>
                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        className="rounded-xl hover:bg-rose-500/10 text-rose-500"
                                        onClick={() => handleRemove(offer.id)}
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </Button>
                                </div>

                                <div className="space-y-2">
                                    <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary/10 text-primary">
                                        {offer.type}
                                    </span>
                                    <h3 className="text-2xl font-black tracking-tight group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                                        {offer.title}
                                    </h3>
                                    <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground">
                                        <Building2 className="w-4 h-4 text-primary/50" />
                                        {offer.company}
                                    </div>
                                </div>

                                <p className="text-sm text-muted-foreground font-medium line-clamp-3 leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                                    {offer.description}
                                </p>
                            </div>

                            <div className="pt-8 mt-4 border-t border-border/50 flex flex-col gap-3">
                                <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">
                                    <Calendar className="w-3.5 h-3.5" />
                                    Bookmarked {new Date(offer.savedAt).toLocaleDateString()}
                                </div>
                                <div className="flex items-center gap-3">
                                    <Link href={`/dashboard/student/browse/${offer.id}`} className="flex-1">
                                        <Button className="w-full h-14 rounded-2xl gradient-primary text-white font-black text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
                                            Apply Now
                                        </Button>
                                    </Link>
                                    <Link href={`/dashboard/student/browse/${offer.id}`}>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="w-14 h-14 rounded-2xl border-2 hover:bg-muted"
                                        >
                                            <ExternalLink className="w-5 h-5" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    )
}
