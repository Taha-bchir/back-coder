'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import {
    Plus,
    Briefcase,
    Edit,
    Trash2,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api-client'
import type { Offer } from '@/lib/types'
import { cn } from '@/lib/utils'

export default function CompanyOffersPage() {
    const [offers, setOffers] = useState<Offer[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchOffers()
    }, [])

    const fetchOffers = async () => {
        setLoading(true)
        const response = await apiClient.getOffers({ mine: true })

        if (response.success && response.data) {
            setOffers(response.data)
        }
        setLoading(false)
    }

    const handleToggleStatus = async (offerId: string, currentStatus: boolean) => {
        const response = await apiClient.updateOffer(offerId, { isActive: !currentStatus })
        if (response.success) {
            fetchOffers()
        }
    }

    const handleDelete = async (offerId: string) => {
        if (confirm('Irreversibly delete this offer? All candidate data will be lost.')) {
            const response = await apiClient.deleteOffer(offerId)
            if (response.success) {
                fetchOffers()
            }
        }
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
                    <h1 className="text-4xl font-black mb-2 tracking-tight">
                        My Job <span className="gradient-text font-black">Offers</span>
                    </h1>
                    <p className="text-muted-foreground text-lg font-medium">
                        Management console for your organizational recruitment pipeline.
                    </p>
                </div>
                <Link href="/dashboard/company/offers/new">
                    <Button size="lg" className="h-14 rounded-2xl px-8 gradient-secondary text-white font-black shadow-xl shadow-secondary/20 border-0 hover:scale-105 transition-all active:scale-95 space-x-3 uppercase tracking-widest text-xs">
                        <Plus className="w-5 h-5" />
                        <span>Publish New Listing</span>
                    </Button>
                </Link>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid md:grid-cols-4 gap-6"
            >
                {[
                    { label: 'Cumulative Listings', value: offers.length, emoji: '📋', color: 'bg-blue-500' },
                    { label: 'Active Pipeline', value: offers.filter(o => o.isActive).length, emoji: '⚡', color: 'bg-emerald-500' },
                    { label: 'Archived / Hidden', value: offers.filter(o => !o.isActive).length, emoji: '⏸️', color: 'bg-muted' },
                    { label: 'Market Visibility', value: '2.4K+', emoji: '👁️', color: 'bg-purple-500' },
                ].map((stat, idx) => (
                    <div
                        key={idx}
                        className="p-8 rounded-[2rem] border border-border bg-card shadow-sm group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-muted/20 rounded-full -mr-12 -mt-12 transition-transform duration-700 group-hover:scale-150" />
                        <div className="text-3xl mb-4 relative z-10">{stat.emoji}</div>
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest relative z-10">{stat.label}</p>
                        <p className="text-3xl font-black mt-1 relative z-10">{stat.value}</p>
                    </div>
                ))}
            </motion.div>

            {/* Offers List */}
            {loading ? (
                <div className="space-y-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-24 bg-muted animate-pulse rounded-[2rem] border border-border" />
                    ))}
                </div>
            ) : offers.length === 0 ? (
                <div className="text-center py-32 rounded-[3.5rem] border-2 border-dashed border-border bg-muted/10">
                    <Briefcase className="w-20 h-20 mx-auto text-muted-foreground/20 mb-6" />
                    <h3 className="text-2xl font-black mb-2">No active listings</h3>
                    <p className="text-muted-foreground font-medium mb-10">Start your recruitment journey by publishing your first opportunity.</p>
                    <Link href="/dashboard/company/offers/new">
                        <Button className="h-14 px-10 rounded-2xl gradient-secondary text-white font-black shadow-xl shadow-secondary/20 border-0">
                            Create First Listing
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="rounded-[2.5rem] border border-border bg-card shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-muted/20 border-b border-border">
                                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Listing Title</th>
                                    <th className="px-10 py-6 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Classification</th>
                                    <th className="px-10 py-6 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Status</th>
                                    <th className="px-10 py-6 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Registry Date</th>
                                    <th className="px-10 py-6 text-right text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Commands</th>
                                </tr>
                            </thead>
                            <tbody>
                                {offers.map((offer, idx) => (
                                    <motion.tr
                                        key={offer._id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="border-b border-border hover:bg-muted/10 transition-colors group"
                                    >
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-5">
                                                <div className="w-14 h-14 rounded-2xl bg-muted group-hover:bg-primary group-hover:text-white transition-all duration-500 flex items-center justify-center font-black text-xl border border-border group-hover:border-primary/20">
                                                    {offer.title.charAt(0)}
                                                </div>
                                                <div className="min-w-0">
                                                    <Link href={`/dashboard/company/offers/${offer._id}`}>
                                                        <p className="font-black text-xl tracking-tight leading-none group-hover:text-primary transition-colors cursor-pointer truncate max-w-[300px]">
                                                            {offer.title}
                                                        </p>
                                                    </Link>
                                                    <p className="text-xs font-bold text-muted-foreground mt-2 line-clamp-1 opacity-70">
                                                        {offer.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 text-center">
                                            <span className="inline-block px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-muted text-foreground border border-border">
                                                {offer.type}
                                            </span>
                                        </td>
                                        <td className="px-10 py-8 text-center">
                                            <button
                                                onClick={() => handleToggleStatus(offer._id, offer.isActive)}
                                                className={cn(
                                                    "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
                                                    offer.isActive
                                                        ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 hover:bg-emerald-500/20"
                                                        : "bg-muted text-muted-foreground border-border hover:bg-muted/80"
                                                )}
                                            >
                                                <div className={cn("w-2 h-2 rounded-full", offer.isActive ? "bg-emerald-500 animate-pulse" : "bg-muted-foreground")} />
                                                {offer.isActive ? 'Visible' : 'Inactive'}
                                            </button>
                                        </td>
                                        <td className="px-10 py-8 text-center text-sm font-bold text-muted-foreground">
                                            {new Date(offer.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </td>
                                        <td className="px-10 py-8 text-right">
                                            <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                                                <Link href={`/dashboard/company/offers/${offer._id}`}>
                                                    <Button size="icon" variant="ghost" className="w-11 h-11 rounded-full bg-muted/50 hover:bg-blue-500 hover:text-white">
                                                        <Edit className="w-4 h-4" />
                                                    </Button>
                                                </Link>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    className="w-11 h-11 rounded-full bg-muted/50 text-rose-500 hover:bg-rose-500 hover:text-white"
                                                    onClick={() => handleDelete(offer._id)}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    )
}
