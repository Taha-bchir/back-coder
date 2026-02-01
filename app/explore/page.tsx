'use client'

import { AnimatedBackground } from '@/components/animated-background'
import { InteractiveCursor } from '@/components/interactive-cursor'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { motion } from 'framer-motion'
import {
    Search,
    Building2,
    Calendar,
    Briefcase,
    ArrowRight,
    Filter,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api-client'
import type { Offer } from '@/lib/types'
import { Navbar } from '@/components/navbar'
import { cn } from '@/lib/utils'

export default function ExplorePage() {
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

    const filteredOffers = offers.filter(offer =>
        offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offer.description.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="relative min-h-screen overflow-hidden bg-background">
            <AnimatedBackground />
            <InteractiveCursor />
            <Navbar />

            {/* Main Content */}
            <main className="relative z-10 pt-32 px-4 md:px-8 pb-32">
                <div className="max-w-7xl mx-auto space-y-16">
                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row items-end justify-between gap-8 border-b border-border/50 pb-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-4 max-w-2xl"
                        >
                            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
                                Explore <span className="gradient-text">Future</span> Careers
                            </h1>
                            <p className="text-xl text-muted-foreground font-medium leading-relaxed">
                                Discover exceptional internships and job opportunities from industry leaders.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-right hidden md:block"
                        >
                            <p className="text-4xl font-black gradient-text">{filteredOffers.length}</p>
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Active Listings</p>
                        </motion.div>
                    </div>

                    {/* Search & Filter Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid md:grid-cols-12 gap-6 items-center"
                    >
                        <div className="md:col-span-8 relative group">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                            <Input
                                type="text"
                                placeholder="Search by title, company, or keywords..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-16 pl-14 pr-6 rounded-[2rem] bg-card/50 backdrop-blur-xl border-border/50 focus:border-primary/50 text-lg transition-all shadow-xl shadow-black/5"
                            />
                        </div>

                        <div className="md:col-span-4 flex items-center justify-between gap-2 bg-muted/30 p-2 rounded-[2rem] border border-border/50">
                            {['all', 'PFE', 'SUMMER', 'JOB'].map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setSelectedType(type)}
                                    className={cn(
                                        'px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-300 flex-1',
                                        selectedType === type
                                            ? 'gradient-primary text-white shadow-lg'
                                            : 'text-muted-foreground hover:text-foreground'
                                    )}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Offers Grid */}
                    {loading ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="h-64 rounded-[2.5rem] bg-muted animate-pulse border border-border" />
                            ))}
                        </div>
                    ) : filteredOffers.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-32 rounded-[3rem] border-2 border-dashed border-border bg-muted/10"
                        >
                            <Briefcase className="w-20 h-20 mx-auto text-muted-foreground/30 mb-6" />
                            <h3 className="text-2xl font-bold mb-2">No matching opportunities</h3>
                            <p className="text-muted-foreground font-medium">Try adjusting your search criteria or filters.</p>
                        </motion.div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredOffers.map((offer, idx) => (
                                <motion.div
                                    key={offer._id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="group relative p-8 rounded-[2.5rem] bg-card border border-border flex flex-col justify-between hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />

                                    <div className="space-y-4 relative z-10">
                                        <div className="flex items-center justify-between">
                                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary/10 text-primary">
                                                {offer.type}
                                            </span>
                                            {offer.forumEdition && (
                                                <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground bg-muted/50 px-2 py-1 rounded-md">
                                                    <Calendar className="w-3 h-3" />
                                                    {offer.forumEdition.title}
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-black tracking-tight group-hover:text-primary transition-colors line-clamp-2">
                                                {offer.title}
                                            </h3>
                                            <p className="flex items-center gap-2 text-sm font-bold text-muted-foreground mt-2">
                                                <Building2 className="w-4 h-4 text-primary/50" />
                                                {offer.company?.name || 'Top Company'}
                                            </p>
                                        </div>
                                        <p className="text-sm text-muted-foreground line-clamp-3 font-medium leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                                            {offer.description}
                                        </p>
                                    </div>

                                    <div className="pt-8 mt-4 border-t border-border/50 flex items-center justify-between relative z-10">
                                        <Link href="/auth/login" className="flex-1">
                                            <Button
                                                className="w-full h-12 rounded-2xl gradient-primary text-white font-bold text-sm shadow-lg shadow-primary/20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                                            >
                                                Apply Now
                                            </Button>
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {/* CTA Banner */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="bg-card p-12 md:p-20 rounded-[3rem] border border-border flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-transparent opacity-50" />
                        <div className="max-w-xl space-y-6 relative z-10">
                            <h2 className="text-4xl md:text-5xl font-black leading-tight">
                                Didn&apos;t find what you were <span className="gradient-text">looking for?</span>
                            </h2>
                            <p className="text-lg text-muted-foreground font-medium">
                                Create an account to get personalized recommendations and be the first to know when new offers match your profile.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 relative z-10">
                            <Link href="/register?role=student">
                                <Button size="lg" className="h-16 px-10 rounded-2xl gradient-primary text-white border-0 font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                                    Join as Student
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    )
}
