'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { motion } from 'framer-motion'
import {
    Briefcase,
    Search,
    Building2,
    Calendar,
    Bookmark,
    ExternalLink,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'
import type { Offer } from '@/lib/types'
import { cn } from '@/lib/utils'

export default function BrowseOffersPage() {
    const { user } = useAuth()
    const [offers, setOffers] = useState<Offer[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedType, setSelectedType] = useState<string>('all')

    useEffect(() => {
        fetchOffers()
    }, [selectedType])

    const fetchOffers = async () => {
        setLoading(true)
        const params = selectedType !== 'all' ? { type: selectedType } : undefined
        const response = await apiClient.getOffers(params)

        if (response.success && response.data) {
            setOffers(response.data.filter(o => o.isActive))
        }
        setLoading(false)
    }

    const handleApply = async (offerId: string) => {
        const response = await apiClient.applyToOffer({ offerId })
        if (response.success) {
            alert('Application submitted successfully!')
        } else {
            alert(response.error || 'Failed to apply')
        }
    }

    const filteredOffers = offers.filter(offer =>
        offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offer.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (offer.company?.name || '').toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="space-y-8 text-foreground pb-20">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-6"
            >
                <div className="space-y-2">
                    <h1 className="text-4xl font-black tracking-tight">
                        Browse <span className="gradient-text font-black">Opportunities</span>
                    </h1>
                    <p className="text-muted-foreground text-lg font-medium">
                        Discover and apply to the best internships and jobs.
                    </p>
                </div>
                <div className="flex items-center gap-4 bg-muted/50 p-1.5 rounded-2xl border border-border">
                    {['all', 'PFE', 'SUMMER', 'JOB'].map((type) => (
                        <button
                            key={type}
                            onClick={() => setSelectedType(type)}
                            className={cn(
                                "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300",
                                selectedType === type
                                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Search & Filter Bar */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="relative group"
            >
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                    type="text"
                    placeholder="Search by role, company, or skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-16 pl-14 pr-6 rounded-[2rem] bg-card border-border focus:border-primary/50 text-lg transition-all shadow-sm"
                />
            </motion.div>

            {/* Results Count */}
            <div className="flex items-center justify-between px-2">
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                    Found {filteredOffers.length} Listings
                </p>
            </div>

            {/* Offers Grid */}
            {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="h-72 rounded-[2.5rem] bg-muted animate-pulse border border-border" />
                    ))}
                </div>
            ) : filteredOffers.length === 0 ? (
                <div className="text-center py-32 rounded-[3rem] border-2 border-dashed border-border bg-muted/10">
                    <Briefcase className="w-20 h-20 mx-auto text-muted-foreground/20 mb-6" />
                    <h3 className="text-2xl font-black mb-2">No listings found</h3>
                    <p className="text-muted-foreground font-medium">Try adjusting your filters or search query.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredOffers.map((offer, idx) => (
                        <motion.div
                            key={offer._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="group p-8 rounded-[2.5rem] border border-border bg-card hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 flex flex-col justify-between"
                        >
                            <div className="space-y-6">
                                <div className="flex items-start justify-between">
                                    <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                                        <Briefcase className="w-7 h-7" />
                                    </div>
                                    <Button size="icon" variant="ghost" className="rounded-xl hover:bg-muted text-muted-foreground">
                                        <Bookmark className="w-5 h-5" />
                                    </Button>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary/10 text-primary">
                                            {offer.type}
                                        </span>
                                        {offer.forumEdition && (
                                            <span className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground">
                                                <Calendar className="w-3 h-3" />
                                                {offer.forumEdition.title}
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="text-2xl font-black tracking-tight group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                                        {offer.title}
                                    </h3>
                                    <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground">
                                        <Building2 className="w-4 h-4 text-primary/50" />
                                        {offer.company?.name || 'Top Company'}
                                    </div>
                                </div>

                                <p className="text-sm text-muted-foreground font-medium line-clamp-3 leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                                    {offer.description}
                                </p>
                            </div>

                            <div className="pt-8 mt-4 border-t border-border/50 flex items-center gap-3">
                                <Button
                                    className="flex-1 h-14 rounded-2xl gradient-primary text-white font-black text-sm shadow-xl shadow-primary/20 hover:scale-[1.03] transition-all"
                                    onClick={() => handleApply(offer._id)}
                                >
                                    Quick Apply
                                </Button>
                                <Link href={`/dashboard/student/browse/${offer._id}`}>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="w-14 h-14 rounded-2xl border-2 hover:bg-muted transition-colors"
                                    >
                                        <ExternalLink className="w-5 h-5" />
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    )
}
