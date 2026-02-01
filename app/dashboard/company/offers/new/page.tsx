'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { motion } from 'framer-motion'
import {
    ArrowLeft,
    Save,
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { apiClient } from '@/lib/api-client'
import type { OfferType } from '@/lib/types'
import { cn } from '@/lib/utils'

export default function CreateOfferPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        type: 'PFE' as OfferType,
        description: '',
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const response = await apiClient.createOffer(formData)

            if (response.success) {
                alert('Offer created successfully!')
                router.push('/dashboard/company/offers')
            } else {
                alert(response.error || 'Failed to create offer')
            }
        } catch (error) {
            alert('An error occurred')
        } finally {
            setLoading(false)
        }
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
                    className="inline-flex items-center gap-3 text-muted-foreground hover:text-primary mb-6 font-bold transition-colors group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    Back to Management
                </Link>
                <h1 className="text-4xl md:text-5xl font-black mb-2 tracking-tight">Post <span className="gradient-text font-black">Offer</span></h1>
                <p className="text-muted-foreground text-lg font-medium">Draft a new opportunity and attract exceptional talent.</p>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-10">
                {/* Form Area */}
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
                                <Label htmlFor="title" className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-50">
                                    Opportunity Designation
                                </Label>
                                <Input
                                    id="title"
                                    type="text"
                                    placeholder="e.g. Senior Frontend Architect"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                    className="h-14 rounded-2xl bg-muted/30 border-border focus:border-primary/50 text-base font-bold px-6"
                                />
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="type" className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-50">
                                    Placement Category
                                </Label>
                                <select
                                    id="type"
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value as OfferType })}
                                    className="w-full h-14 px-6 rounded-2xl border border-border bg-muted/30 text-base font-bold appearance-none cursor-pointer focus:border-primary/50 outline-none"
                                    required
                                >
                                    <option value="PFE" className="bg-card">PFE (End of Studies Project)</option>
                                    <option value="SUMMER" className="bg-card">Summer Internship</option>
                                    <option value="JOB" className="bg-card">Full-time Position</option>
                                </select>
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="description" className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-50">
                                    Operational Description
                                </Label>
                                <textarea
                                    id="description"
                                    placeholder="Define the mission, technical stack, and organizational impact..."
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                    rows={12}
                                    className="w-full px-6 py-5 rounded-[2rem] border border-border bg-muted/30 text-base font-medium resize-none focus:border-primary/50 outline-none transition-all placeholder:opacity-50"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button
                                type="submit"
                                disabled={loading}
                                className="flex-1 h-14 rounded-2xl gradient-secondary text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-secondary/20 border-0 hover:scale-[1.02] transition-all"
                            >
                                {loading ? (
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity }}
                                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                    />
                                ) : (
                                    <>
                                        <Save className="w-5 h-5 mr-3" />
                                        Authorize Publication
                                    </>
                                )}
                            </Button>
                            <Link href="/dashboard/company/offers" className="flex-1">
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="w-full h-14 rounded-2xl border-2 font-black uppercase tracking-widest text-xs hover:bg-muted"
                                >
                                    Discard
                                </Button>
                            </Link>
                        </div>
                    </motion.form>
                </div>

                {/* Preview / Info Area */}
                <div className="lg:col-span-5 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="p-10 rounded-[2.5rem] bg-secondary text-white shadow-2xl shadow-secondary/20 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
                        <h3 className="text-2xl font-black mb-6 relative z-10">Real-time <span className="text-white/60">Insight</span></h3>

                        <div className="space-y-6 relative z-10">
                            <div>
                                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-black tracking-widest bg-white/20 uppercase border border-white/10">
                                    {formData.type}
                                </span>
                                <h4 className="text-3xl font-black mt-4 leading-tight">
                                    {formData.title || 'Your Title Here'}
                                </h4>
                            </div>
                            <div className="h-[1px] bg-white/10 w-full" />
                            <div className="prose prose-invert max-w-none">
                                <p className="text-white/70 text-sm font-medium leading-relaxed whitespace-pre-wrap line-clamp-[12]">
                                    {formData.description || 'Define your mission to see it rendered here. A great description attracts 40% more qualified talent.'}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="p-10 rounded-[2.5rem] border border-border bg-card space-y-6">
                        <h3 className="text-xl font-black">Performance Tips</h3>
                        <div className="space-y-4">
                            {[
                                { title: 'Authenticity', text: 'Use real mission details instead of generic templates.' },
                                { title: 'Impact', text: 'Clarify how this role affects the organization.' },
                                { title: 'Clarity', text: 'List clear technical requirements and soft skills.' }
                            ].map((tip, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center font-black text-secondary text-xs shrink-0">{i + 1}</div>
                                    <div>
                                        <p className="font-bold text-sm leading-none mb-1">{tip.title}</p>
                                        <p className="text-xs text-muted-foreground font-medium">{tip.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
