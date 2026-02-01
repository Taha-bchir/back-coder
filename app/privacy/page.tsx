'use client'

import { AnimatedBackground } from '@/components/animated-background'
import { InteractiveCursor } from '@/components/interactive-cursor'
import { ThemeToggle } from '@/components/theme-toggle'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ShieldCheck, Lock, Eye, FileText } from 'lucide-react'

export default function PrivacyPage() {
    return (
        <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
            <AnimatedBackground />
            <InteractiveCursor />

            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 md:px-12 md:py-6">
                <Link href="/" className="text-2xl font-black gradient-text italic">
                    LINKED
                </Link>
                <ThemeToggle />
            </nav>

            <main className="relative z-10 pt-32 pb-20 px-6 md:px-12">
                <div className="max-w-4xl mx-auto space-y-12">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
                        <div className="inline-flex p-4 rounded-3xl bg-primary/10 text-primary mb-2">
                            <ShieldCheck className="w-10 h-10" />
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase italic">Privacy <span className="gradient-text">Policy</span></h1>
                        <p className="text-xl text-muted-foreground font-medium italic">from campus to career</p>
                    </motion.div>

                    <section className="p-10 md:p-16 rounded-[3rem] border border-border/50 bg-card/40 backdrop-blur-xl shadow-xl space-y-10 prose prose-invert max-w-none">
                        <div className="space-y-4">
                            <h2 className="text-2xl font-black flex items-center gap-3"><Eye className="w-6 h-6 text-primary" /> Introduction</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                At LINKED, we are committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you use our platform to navigate from campus to career.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-black flex items-center gap-3"><Lock className="w-6 h-6 text-secondary" /> Data Collection</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We collect information you provide directly to us, such as your name, email address, profile information, and CVs. For companies, we collect business information and job offer details.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-black flex items-center gap-3"><FileText className="w-6 h-6 text-green-500" /> Use of Data</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We use your data to:
                                <ul className="list-disc pl-5 mt-4 space-y-2 opacity-80 font-medium">
                                    <li>Facilitate applications between students and companies</li>
                                    <li>Personalize your experience on the platform</li>
                                    <li>Communicate important updates about the forum</li>
                                    <li>Ensure platform security and prevent fraud</li>
                                </ul>
                            </p>
                        </div>

                        <div className="pt-10 border-t border-border/50 text-center uppercase tracking-widest font-black text-[10px]">
                            <p className="text-muted-foreground italic">If you have any questions about this policy, contact us at privacy@linked.com</p>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    )
}
