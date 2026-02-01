'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { motion } from 'framer-motion'
import {
    ArrowLeft,
    Save,
    Loader2,
} from 'lucide-react'
import Link from 'next/link'
import { useRouter, useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api-client'
import type { OfferType } from '@/lib/types'
import { cn } from '@/lib/utils'

export default function EditOfferPage() {
    const router = useRouter()
    const { id } = useParams()
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        type: 'PFE' as OfferType,
        description: '',
        isActive: true,
    })

    useEffect(() => {
        if (id) {
            fetchOffer()
        }
    }, [id])

    const fetchOffer = async () => {
        const response = await apiClient.getOffer(id as string)
        if (response.success && response.data) {
            setFormData({
                title: response.data.title,
                type: response.data.type,
                description: response.data.description,
                isActive: response.data.isActive,
            })
        } else {
            alert(response.error || 'Failed to fetch offer')
            router.push('/dashboard/company/offers')
        }
        setLoading(false)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)
        try {
            const response = await apiClient.updateOffer(id as string, formData)
            if (response.success) {
                alert('Offer updated successfully!')
                router.push('/dashboard/company/offers')
            } else {
                alert(response.error || 'Failed to update offer')
            }
        } catch (error) {
            alert('An error occurred')
        } finally {
            setSubmitting(false)
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="relative">
                    <div className="w-16 h-16 rounded-full border-4 border-muted border-t-primary animate-spin" />
                    <div className="mt-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-center">Loading Data</div>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-10 pb-20 text-foreground">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <Link
                    href="/dashboard/company/offers"
                    className="inline-flex items-center gap-3 text-muted-foreground hover:text-secondary mb-6 font-bold transition-colors group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    Back to Management
                </Link>
                <h1 className="text-4xl md:text-5xl font-black mb-2 tracking-tight">Edit <span className="gradient-text font-black">Offer</span></h1>
                <p className="text-muted-foreground text-lg font-medium">Refine your opportunity details to optimize candidate matching.</p>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-10">
                <div className="lg:col-span-7">
                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        onSubmit={handleSubmit}
                        className="space-y-8 p-10 rounded-[2.5rem] border border-border bg-card shadow-sm"
                    >
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <Label htmlFor="title" className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-50">Identity Designation</Label>
                                <Input
                                    id="title"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                    className="h-14 rounded-2xl bg-muted/30 border-border focus:border-secondary/50 text-base font-bold px-6"
                                />
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="type" className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-50">Placement Class</Label>
                                <select
                                    id="type"
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value as OfferType })}
                                    className="w-full h-14 px-6 rounded-2xl border border-border bg-muted/30 text-base font-bold appearance-none cursor-pointer focus:border-secondary/50 outline-none"
                                    required
                                >
                                    <option value="PFE" className="bg-card">PFE (End of Studies Project)</option>
                                    <option value="SUMMER" className="bg-card">Summer Internship</option>
                                    <option value="JOB" className="bg-card">Full-time Position</option>
                                </select>
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="description" className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-50">Operational Protocol</Label>
                                <textarea
                                    id="description"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                    rows={12}
                                    className="w-full px-6 py-5 rounded-[2rem] border border-border bg-muted/30 text-base font-medium resize-none focus:border-secondary/50 outline-none transition-all"
                                />
                            </div>

                            <div className="flex items-center gap-4 p-6 rounded-2xl bg-muted/20 border border-border">
                                <input
                                    type="checkbox"
                                    id="isActive"
                                    checked={formData.isActive}
                                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                    className="w-5 h-5 rounded-lg border-muted-foreground accent-secondary cursor-pointer"
                                />
                                <Label htmlFor="isActive" className="text-sm font-black uppercase tracking-widest cursor-pointer opacity-70">Visibility Status: {formData.isActive ? 'Active & Searchable' : 'Hidden / Internal Only'}</Label>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button type="submit" disabled={submitting} className="flex-1 h-14 rounded-2xl gradient-secondary text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-secondary/20 border-0 hover:scale-[1.02] transition-all">
                                {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5 mr-3" /> Commit Changes</>}
                            </Button>
                            <Link href="/dashboard/company/offers" className="flex-1">
                                <Button type="button" variant="outline" className="w-full h-14 rounded-2xl border-2 font-black uppercase tracking-widest text-xs hover:bg-muted">Cancel</Button>
                            </Link>
                        </div>
                    </motion.form>
                </div>

                {/* Info Panel */}
                <div className="lg:col-span-5 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="p-10 rounded-[2.5rem] bg-secondary text-white shadow-2xl shadow-secondary/20 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
                        <h3 className="text-2xl font-black mb-6 relative z-10">Current <span className="text-white/60">State</span></h3>

                        <div className="space-y-6 relative z-10">
                            <div>
                                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-black tracking-widest bg-white/20 uppercase border border-white/10">
                                    {formData.type}
                                </span>
                                <h4 className="text-3xl font-black mt-4 leading-tight">
                                    {formData.title || 'Untitled Opportunity'}
                                </h4>
                            </div>
                            <div className="h-[1px] bg-white/10 w-full" />
                            <div className="prose prose-invert max-w-none">
                                <p className="text-white/70 text-sm font-medium leading-relaxed whitespace-pre-wrap line-clamp-[12]">
                                    {formData.description || 'No description provided.'}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="p-10 rounded-[2.5rem] border border-border bg-card space-y-6 shadow-sm">
                        <h3 className="text-xl font-black">History & Context</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-3 border-b border-border">
                                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Entity Status</span>
                                <span className={cn("text-xs font-black uppercase tracking-widest", formData.isActive ? 'text-emerald-500' : 'text-rose-500')}>
                                    {formData.isActive ? 'Live' : 'Archived'}
                                </span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-border">
                                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Candidate Limit</span>
                                <span className="text-xs font-bold">Unlimited</span>
                            </div>
                            <div className="flex justify-between items-center py-3">
                                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Publication ID</span>
                                <span className="text-xs font-bold font-mono opacity-50">{(id as string).slice(-8).toUpperCase()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
