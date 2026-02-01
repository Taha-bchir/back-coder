'use client'

import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Briefcase,
    Search,
    CheckCircle,
    XCircle,
    Eye,
    Trash2,
    Building,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api-client'
import type { Offer } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export default function AdminOffersPage() {
    const [offers, setOffers] = useState<Offer[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')

    useEffect(() => {
        fetchOffers()
    }, [])

    const fetchOffers = async () => {
        setLoading(true)
        const response = await apiClient.getOffers()
        if (response.success && response.data) {
            setOffers(response.data)
        }
        setLoading(false)
    }

    const filteredOffers = offers.filter(offer =>
        offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offer.company?.name?.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const toggleOfferStatus = async (offerId: string, currentStatus: boolean) => {
        try {
            const response = await apiClient.updateOffer(offerId, { isActive: !currentStatus })
            if (response.success) {
                setOffers(offers.map(o => o._id === offerId ? { ...o, isActive: !currentStatus } : o))
            }
        } catch (err) {
            console.error("Failed to update offer status", err)
        }
    }

    return (
        <div className="space-y-10 pb-20 text-foreground">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-4xl font-black mb-2 tracking-tight">Offer <span className="gradient-text font-black">Moderation</span></h1>
                <p className="text-muted-foreground text-lg font-medium">Global console for verifying and managing recruitment listings.</p>
            </motion.div>

            {/* Search Box */}
            <div className="relative w-full md:w-[600px] group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                    placeholder="Search by job title, description, or company name..."
                    className="h-14 pl-14 rounded-2xl bg-card border-border focus:border-primary/50 text-base"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 gap-6">
                <AnimatePresence mode="popLayout">
                    {loading ? (
                        Array(4).fill(0).map((_, i) => (
                            <div key={i} className="h-32 bg-muted/40 rounded-[2.5rem] animate-pulse border border-border" />
                        ))
                    ) : filteredOffers.length === 0 ? (
                        <div className="text-center py-32 rounded-[3.5rem] border-2 border-dashed border-border bg-muted/10">
                            <Briefcase className="w-20 h-20 mx-auto text-muted-foreground/20 mb-6" />
                            <h3 className="text-2xl font-black mb-2">No listings found</h3>
                            <p className="text-muted-foreground font-medium">Adjust your search or check again later.</p>
                        </div>
                    ) : (
                        filteredOffers.map((offer, idx) => (
                            <motion.div
                                key={offer._id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: idx * 0.05 }}
                                className="p-8 rounded-[2.5rem] border border-border bg-card hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 group relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8"
                            >
                                <div className="flex items-center gap-8 flex-1">
                                    <div className={cn(
                                        "w-20 h-20 rounded-3xl flex items-center justify-center text-3xl font-black shadow-inner transition-all group-hover:scale-105",
                                        offer.isActive ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/10' : 'bg-rose-500/10 text-rose-600 border border-rose-500/10'
                                    )}>
                                        {(offer.company?.name || 'O').charAt(0)}
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-4">
                                            <h3 className="text-2xl font-black tracking-tight leading-none">{offer.title}</h3>
                                            <span className="px-3 py-1.5 rounded-xl bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/10">{offer.type}</span>
                                        </div>
                                        <p className="flex items-center gap-3 font-bold text-muted-foreground/80">
                                            <Building className="w-4 h-4 text-primary/50" /> {offer.company?.name || 'Partner Company'}
                                            <span className="w-1.5 h-1.5 rounded-full bg-border" />
                                            <span className="text-xs">Published {new Date(offer.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <div className="hidden lg:block text-right mr-6">
                                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em] mb-1">State</p>
                                        <p className={cn("text-xs font-black uppercase tracking-widest", offer.isActive ? 'text-emerald-500' : 'text-rose-500')}>
                                            {offer.isActive ? 'Active' : 'Archived'}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3 w-full md:w-auto">
                                        <Button
                                            variant="outline"
                                            onClick={() => toggleOfferStatus(offer._id, offer.isActive)}
                                            className={cn(
                                                "h-14 px-8 rounded-2xl font-black text-xs uppercase tracking-widest border-2 transition-all flex-1 md:flex-none",
                                                offer.isActive ? 'hover:bg-rose-500/5 hover:text-rose-600 hover:border-rose-500/20' : 'hover:bg-emerald-500/5 hover:text-emerald-600 hover:border-emerald-500/20'
                                            )}
                                        >
                                            {offer.isActive ? <><XCircle className="w-4 h-4 mr-3" /> Deactivate</> : <><CheckCircle className="w-4 h-4 mr-3" /> Activate</>}
                                        </Button>
                                        <Link href={`/dashboard/student/browse/${offer._id}`}>
                                            <Button variant="outline" className="h-14 w-14 rounded-2xl border-2 hover:bg-muted font-black">
                                                <Eye className="w-5 h-5" />
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="ghost"
                                            className="h-14 w-14 rounded-2xl bg-muted/30 hover:bg-rose-500 hover:text-white transition-all text-rose-500"
                                            onClick={async () => {
                                                if (confirm(`Irreversibly delete "${offer.title}"? This will remove all associated applications.`)) {
                                                    const res = await apiClient.deleteOffer(offer._id)
                                                    if (res.success) {
                                                        setOffers(prev => prev.filter(o => o._id !== offer._id))
                                                        alert('Listing purged successfully')
                                                    } else {
                                                        alert(res.error || 'Failed to purge listing')
                                                    }
                                                }
                                            }}
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}
